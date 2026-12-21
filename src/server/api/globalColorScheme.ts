import {
  ColorSchemeThemeBasedModelSchema,
  type ColorSchemeThemeBasedModel,
} from '../models/colorSchemeThemeBasedModel';
import type { UpdateColorScheme } from '../parameters/updateColorScheme';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/** Get default color scheme for the instance */
export async function getDefaultColorScheme(
  client: Client,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: '/rest/api/color-scheme/default',
    method: 'GET',
    schema: ColorSchemeThemeBasedModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get information about the current color scheme for the instance */
export async function getGlobalColorScheme(
  client: Client,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: '/rest/api/color-scheme',
    method: 'GET',
    schema: ColorSchemeThemeBasedModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update the current color scheme of the instance */
export async function updateColorScheme(
  client: Client,
  parameters: UpdateColorScheme,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: '/rest/api/color-scheme',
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

/** Reset the global color scheme colors to default */
export async function resetGlobalColorScheme(
  client: Client,
  options?: RequestOptions,
): Promise<ColorSchemeThemeBasedModel> {
  const config: SendRequestOptions<ColorSchemeThemeBasedModel> = {
    url: '/rest/api/color-scheme/reset',
    method: 'PUT',
    schema: ColorSchemeThemeBasedModelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
