import { z } from 'zod';
import { apiObject } from '#/core';
import { SpaceSchema, type Space } from './space';
import { HistorySchema, type History } from './history';
import { VersionSchema, type Version } from './version';
import { OperationCheckResultSchema, type OperationCheckResult } from './operationCheckResult';
import { ContainerSchema, type Container } from './container';
import {
  ReferenceRelevantViewRestrictionsSchema,
  type ReferenceRelevantViewRestrictions,
} from './referenceRelevantViewRestrictions';
import { ReferenceSpaceSchema, type ReferenceSpace } from './referenceSpace';
import { ReferenceHistorySchema, type ReferenceHistory } from './referenceHistory';
import { ReferenceContainerSchema, type ReferenceContainer } from './referenceContainer';
import { ReferenceVersionSchema, type ReferenceVersion } from './referenceVersion';

export interface Content {
  id?: string;
  type?: string;
  status?: string;
  title?: string;
  links?: Record<string, unknown> | null;
  space?: Space | null;
  history?: History | null;
  version?: Version | null;
  ancestors?: Content[] | null;
  position?: number;
  operations?: OperationCheckResult[] | null;
  children?: Record<string, unknown> | null;
  descendants?: Record<string, unknown> | null;
  container?: Container | null;
  body?: Record<string, unknown> | null;
  metadata?: Record<string, unknown> | null;
  extensions?: Record<string, unknown> | null;
  restrictions?: Record<string, unknown> | null;
  relevantViewRestrictions?: ReferenceRelevantViewRestrictions | null;
  extractedTextLink?: string;
  spaceRef?: ReferenceSpace | null;
  historyRef?: ReferenceHistory | null;
  containerRef?: ReferenceContainer | null;
  versionRef?: ReferenceVersion | null;
  _links?: {
    base?: string;
    context?: string;
    self?: string;
    webui?: string;
    edit?: string;
    tinyui?: string;
    collection?: string;
  } | null;
  _expandable?: {
    attribute?: string;
    container?: string;
    metadata?: string;
    operations?: string;
    children?: string;
    restrictions?: string;
    history?: string;
    ancestors?: string;
    body?: string;
    version?: string;
    descendants?: string;
    space?: string;
    extensions?: string;
    relevantViewRestrictions?: string;
  } | null;
  [key: string]: unknown;
}

export interface ContentInput {
  id?: string;
  type?: string;
  status?: string;
  title?: string;
  links?: Record<string, unknown> | null;
  space?: z.input<typeof SpaceSchema> | null;
  history?: z.input<typeof HistorySchema> | null;
  version?: z.input<typeof VersionSchema> | null;
  ancestors?: ContentInput[] | null;
  position?: number;
  operations?: z.input<typeof OperationCheckResultSchema>[] | null;
  children?: Record<string, unknown> | null;
  descendants?: Record<string, unknown> | null;
  container?: z.input<typeof ContainerSchema> | null;
  body?: Record<string, unknown> | null;
  metadata?: Record<string, unknown> | null;
  extensions?: Record<string, unknown> | null;
  restrictions?: Record<string, unknown> | null;
  relevantViewRestrictions?: z.input<typeof ReferenceRelevantViewRestrictionsSchema> | null;
  extractedTextLink?: string;
  spaceRef?: z.input<typeof ReferenceSpaceSchema> | null;
  historyRef?: z.input<typeof ReferenceHistorySchema> | null;
  containerRef?: z.input<typeof ReferenceContainerSchema> | null;
  versionRef?: z.input<typeof ReferenceVersionSchema> | null;
  _links?: {
    base?: string;
    context?: string;
    self?: string;
    webui?: string;
    edit?: string;
    tinyui?: string;
    collection?: string;
  } | null;
  _expandable?: {
    attribute?: string;
    container?: string;
    metadata?: string;
    operations?: string;
    children?: string;
    restrictions?: string;
    history?: string;
    ancestors?: string;
    body?: string;
    version?: string;
    descendants?: string;
    space?: string;
    extensions?: string;
    relevantViewRestrictions?: string;
  } | null;
}

export const ContentSchema = apiObject({
  id: z.string().optional(),
  type: z.string().optional(),
  status: z.string().optional(),
  title: z.string().optional(),
  links: z.record(z.string(), z.any()).nullish(),
  space: SpaceSchema.nullish(),
  history: HistorySchema.nullish(),
  version: VersionSchema.nullish(),
  ancestors: z
    .array(z.lazy((): z.ZodType<Content, ContentInput> => ContentSchema) as z.ZodType<Content, ContentInput>)
    .nullish(),
  position: z.number().optional(),
  operations: z.array(OperationCheckResultSchema).nullish(),
  children: z.record(z.string(), z.any()).nullish(),
  descendants: z.record(z.string(), z.any()).nullish(),
  container: ContainerSchema.nullish(),
  body: z.record(z.string(), z.any()).nullish(),
  metadata: z.record(z.string(), z.any()).nullish(),
  extensions: z.record(z.string(), z.any()).nullish(),
  restrictions: z.record(z.string(), z.any()).nullish(),
  relevantViewRestrictions: ReferenceRelevantViewRestrictionsSchema.nullish(),
  extractedTextLink: z.string().optional(),
  spaceRef: ReferenceSpaceSchema.nullish(),
  historyRef: ReferenceHistorySchema.nullish(),
  containerRef: ReferenceContainerSchema.nullish(),
  versionRef: ReferenceVersionSchema.nullish(),
  _links: apiObject({
    base: z.string().optional(),
    context: z.string().optional(),
    self: z.string().optional(),
    webui: z.string().optional(),
    edit: z.string().optional(),
    tinyui: z.string().optional(),
    collection: z.string().optional(),
  }).nullish(),
  _expandable: apiObject({
    attribute: z.string().optional(),
    container: z.string().optional(),
    metadata: z.string().optional(),
    operations: z.string().optional(),
    children: z.string().optional(),
    restrictions: z.string().optional(),
    history: z.string().optional(),
    ancestors: z.string().optional(),
    body: z.string().optional(),
    version: z.string().optional(),
    descendants: z.string().optional(),
    space: z.string().optional(),
    extensions: z.string().optional(),
    relevantViewRestrictions: z.string().optional(),
  }).nullish(),
}) satisfies z.ZodType<Content, ContentInput>;
