import { z } from 'zod';
import { fields, named } from './catalog.js';

const symbols = {
  eq: '=',
  ne: '!=',
  gt: '>',
  gte: '>=',
  lt: '<',
  lte: '<=',
  contains: '~',
  notContains: '!~',
  in: 'in',
  notIn: 'not in',
} as const;

type Op = keyof typeof symbols;
type Literal = string | number;
type Fn<T extends string> = { readonly fn: string; readonly args: readonly Literal[]; readonly result?: T };
type Field = keyof typeof fields;
type UserField = Extract<Field, 'user' | `user.${string}`>;
type Scope = 'content' | 'user';
type Context<F> = F extends UserField ? 'user' : 'content';
type Allowed<S> = S extends 'user' ? UserField | 'type' : Exclude<Field, UserField>;
type Ops<F extends Field> = (typeof fields)[F]['ops'][number];
type Kind<F extends Field> = (typeof fields)[F]['type'];
type Value<F extends Field> =
  Kind<F> extends 'id'
    ? Literal
    : Kind<F> extends 'kind'
      ? | 'page'
        | 'blogpost'
        | 'comment'
        | 'attachment'
        | 'space'
        | 'user'
        | 'whiteboard'
        | 'database'
        | 'folder'
        | 'customContent'
      : string | Fn<Kind<F>>;
type Many<F extends Field> = readonly Value<F>[] | Fn<`${Kind<F>}s`>;
type Arg<F extends Field, O> = O extends 'in' | 'notIn' ? Many<F> : Value<F>;
type Condition<F extends Field> = { [O in Ops<F>]?: Arg<F, O> };
type Tree<S extends Scope> = {
  [F in Allowed<S>]?: Condition<F> | ('eq' extends Ops<F> ? Value<F> : never) | ('in' extends Ops<F> ? Many<F> : never);
} & {
  and?: readonly Clause<S>[];
  or?: readonly Clause<S>[];
  not?: Clause<S>;
  orderBy?: Partial<Record<Allowed<S>, 'asc' | 'desc'>>;
};
type Clause<S extends Scope> = Tree<S> | Builder<S> | Raw;
export type CqlQuery = string | Clause<'content'>;

export type UserQuery = string | Clause<'user'>;
type Where<F extends Field> = {
  [K in F]: { [O in Ops<K>]: [name: K, operator: (typeof symbols)[O], value: Arg<K, O>] }[Ops<K>];
}[F];
type Comparisons<F extends Field> = { [O in Ops<F>]: (value: Arg<F, O>) => Builder<Context<F>> };
const render = Symbol.for('confluence.js.cql.render');
class Raw {
  [render]() {
    return this.expression;
  }

  constructor(readonly expression: string) {}
}
function name(value: string) {
  if (!/^[a-zA-Z_][\w.]*$/.test(value)) throw new TypeError('Invalid CQL identifier');

  return value;
}
function literal(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value);

  if (typeof value === 'number' && Number.isFinite(value)) return String(value);

  if (
    value &&
    typeof value === 'object' &&
    'fn' in value &&
    typeof value.fn === 'string' &&
    'args' in value &&
    Array.isArray(value.args)
  ) {
    return name(value.fn) + '(' + value.args.map(literal).join(', ') + ')';
  }

  throw new TypeError('Invalid CQL value');
}
function compare(field: string, op: string, arg: unknown) {
  if (!Object.hasOwn(symbols, op)) throw new TypeError('Invalid CQL operator');

  const operator = symbols[op as Op];

  if (Array.isArray(arg) && (!arg.length || !['in', 'notIn'].includes(op))) throw new TypeError('Invalid CQL list');

  const value = Array.isArray(arg) ? '(' + arg.map(literal).join(', ') + ')' : literal(arg);

  return name(field) + ' ' + operator.toUpperCase() + ' ' + value;
}
function expression(input: unknown): string {
  if (input && typeof input === 'object' && render in input && typeof input[render] === 'function')
    return input[render]();

  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Invalid CQL query');

  const parts: string[] = [];
  let sort = '';

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined) continue;

    if (key === 'orderBy') {
      if (!value || typeof value !== 'object') throw new TypeError('Invalid CQL order');

      sort = Object.entries(value)
        .map(([field, dir]) => {
          if (dir !== 'asc' && dir !== 'desc') throw new TypeError('Invalid CQL direction');

          return name(field) + ' ' + dir.toUpperCase();
        })
        .join(', ');
    } else if (key === 'and' || key === 'or') {
      if (!Array.isArray(value) || !value.length) throw new TypeError('Empty CQL condition');

      parts.push('(' + value.map(child => '(' + expression(child) + ')').join(' ' + key.toUpperCase() + ' ') + ')');
    } else if (key === 'not') parts.push('NOT (' + expression(value) + ')');
    else if (value && typeof value === 'object' && !Array.isArray(value) && !('fn' in value)) {
      for (const [op, arg] of Object.entries(value)) parts.push(compare(key, op, arg));
    } else
      parts.push(compare(key, Array.isArray(value) || ['spaces', 'ids'].includes(value?.result) ? 'in' : 'eq', value));
  }

  if (!parts.length) throw new TypeError('Empty CQL query');

  return parts.join(' AND ') + (sort ? ' ORDER BY ' + sort : '');
}
export function stringify(query: CqlQuery | UserQuery) {
  return typeof query === 'string' ? query : expression(query);
}
function clause(args: unknown[]) {
  if (args.length === 1) return expression(args[0]);

  const op = Object.keys(symbols).find(op => symbols[op as Op] === args[1]);

  if (!op) throw new TypeError('Invalid CQL operator');

  return compare(String(args[0]), op, args[2]);
}
class Builder<S extends Scope> {
  declare readonly scope: S;
  [render]() {
    return this.toString();
  }

  constructor(
    private readonly text: string,
    private readonly order: string[] = [],
  ) {}

  and<F extends Allowed<S>>(...args: [Clause<S>] | Where<F>): Builder<S> {
    return new Builder('(' + this.text + ') AND (' + clause(args) + ')', this.order);
  }

  or<F extends Allowed<S>>(...args: [Clause<S>] | Where<F>): Builder<S> {
    return new Builder('(' + this.text + ') OR (' + clause(args) + ')', this.order);
  }

  not(): Builder<S> {
    return new Builder('NOT (' + this.text + ')', this.order);
  }

  orderBy(field: Allowed<S>, direction: 'asc' | 'desc' = 'asc'): Builder<S> {
    if (!['asc', 'desc'].includes(direction)) throw new TypeError('Invalid CQL direction');

    return new Builder(this.text, [...this.order, name(field) + ' ' + direction.toUpperCase()]);
  }

  orderByDesc(field: Allowed<S>) {
    return this.orderBy(field, 'desc');
  }

  toString(): string {
    return this.text + (this.order.length ? ' ORDER BY ' + this.order.join(', ') : '');
  }
}
function comparisons(field: string, ops: readonly Op[]) {
  return Object.fromEntries(ops.map(op => [op, (value: unknown) => new Builder(compare(field, op, value))]));
}
export const cql = Object.assign((query: Tree<'content'>) => new Builder<'content'>(expression(query)), named, {
  field<F extends Field>(field: F) {
    return comparisons(field, fields[field].ops) as Comparisons<F>;
  },
  customField(field: string) {
    return comparisons(field, Object.keys(symbols) as Op[]) as Record<
      Op,
      (value: Literal | readonly Literal[]) => Builder<'content'>
    >;
  },
  where<A extends Where<Field>>(...args: A) {
    return new Builder<Context<A[0]>>(clause(args));
  },
  func(fn: string, ...args: Literal[]): Fn<never> {
    return { fn: name(fn), args };
  },
  raw(text: string) {
    return new Raw(text);
  },
  stringify,
});
function valid(value: unknown) {
  try {
    if (typeof value !== 'string') expression(value);

    return true;
  } catch {
    return false;
  }
}
export const ContentQuerySchema = z.custom<CqlQuery>(valid);

export const UserQuerySchema = z.custom<UserQuery>(valid);
