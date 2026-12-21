import { SpaceColorSchemeTypeModelSchema, type SpaceColorSchemeTypeModel } from '../models/spaceColorSchemeTypeModel';
import {
  ColorSchemeThemeBasedModelSchema,
  type ColorSchemeThemeBasedModel,
} from '../models/colorSchemeThemeBasedModel';
import type { GetColorSchemeType } from '../parameters/getColorSchemeType';
import type { UpdateColorSchemeType } from '../parameters/updateColorSchemeType';
import type { GetSpaceColorScheme } from '../parameters/getSpaceColorScheme';
import type { UpdateSpaceColorScheme } from '../parameters/updateSpaceColorScheme';
import type { ResetSpaceColorScheme } from '../parameters/resetSpaceColorScheme';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Get the current color scheme type used for a space, it can be global or custom */
export async function getColorSchemeType(
  client: Client,
  parameters: GetColorSchemeType,
  options?: RequestOptions,
): Promise<SpaceColorSchemeTypeModel> {
  const config: SendRequestOptions<SpaceColorSchemeTypeModel> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/color-scheme/type`,
    method: 'GET',
    schema: SpaceColorSchemeTypeModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update the color scheme type used for a space, currently it can be global or custom */
export async function updateColorSchemeType(
  client: Client,
  parameters: UpdateColorSchemeType,
  options?: RequestOptions,
): Promise<SpaceColorSchemeTypeModel> {
  const config: SendRequestOptions<SpaceColorSchemeTypeModel> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/color-scheme/type`,
    method: 'PUT',
    body: {
      type: parameters.type,
    },
    schema: SpaceColorSchemeTypeModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get information about the current color scheme for a space */
export async function getSpaceColorScheme(
  client: Client,
  parameters: GetSpaceColorScheme,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/color-scheme`,
    method: 'GET',
    schema: ColorSchemeThemeBasedModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update the color scheme for a space */
export async function updateSpaceColorScheme(
  client: Client,
  parameters: UpdateSpaceColorScheme,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/color-scheme`,
    method: 'PUT',
    body: {
      colorSchemeModelLight: parameters.colorSchemeModelLight,
      colorSchemeModelDark: parameters.colorSchemeModelDark,
    },
    schema: ColorSchemeThemeBasedModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Reset the space color scheme to use global color scheme */
export async function resetSpaceColorScheme(
  client: Client,
  parameters: ResetSpaceColorScheme,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: `/rest/api/space/${encodeURIComponent(parameters.spaceKey)}/color-scheme/reset`,
    method: 'PUT',
    schema: ColorSchemeThemeBasedModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
