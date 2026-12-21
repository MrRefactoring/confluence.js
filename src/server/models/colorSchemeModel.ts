import { z } from 'zod';
import { apiObject } from '#/core';

export const ColorSchemeModelSchema = apiObject({
  topBarColor: z.string().optional(),
  topBarMenuSelectedBgColor: z.string().optional(),
  topBarMenuSelectedTextColor: z.string().optional(),
  breadcrumbsTextColor: z.string().optional(),
  headerButtonBgColor: z.string().optional(),
  headerButtonTextColor: z.string().optional(),
  searchFieldTextColor: z.string().optional(),
  searchFieldBgColor: z.string().optional(),
  menuItemSelectedBgColor: z.string().optional(),
  menuItemSelectedTextColor: z.string().optional(),
  menuItemTextColor: z.string().optional(),
  headingTextColor: z.string().optional(),
  linkColor: z.string().optional(),
});

export type ColorSchemeModel = z.infer<typeof ColorSchemeModelSchema>;
