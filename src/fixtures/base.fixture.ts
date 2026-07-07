import { test as base } from '@playwright/test';
import { EnvironmentManager } from '../config/EnvironmentManager';
import type { EnvironmentConfig } from '../types/config.types';

type BaseFixtures = {
  envConfig: EnvironmentConfig;
};

export const test = base.extend<BaseFixtures>({
  envConfig: async ({}, use) => {
    await use(EnvironmentManager.getConfig());
  },
});

export { expect } from '@playwright/test';
