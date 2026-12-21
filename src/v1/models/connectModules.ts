import { z } from 'zod';
import { apiObject } from '#/core';
import { ConnectModuleSchema } from './connectModule';

/** @experimental */
export const ConnectModulesSchema = apiObject({
  /**
   * A list of app modules in the same format as the `modules` property in the [app
   * descriptor](https://developer.atlassian.com/cloud/confluence/app-descriptor/).
   */
  modules: z.array(ConnectModuleSchema),
});

/** @experimental */
export type ConnectModules = z.infer<typeof ConnectModulesSchema>;
