import type { StaticEnvironmentConfig } from '../../src/types/config.types';

const config: StaticEnvironmentConfig = {
  env: 'stage',
  baseUrl: 'https://stage.ecomapp.example.com',
  apiBaseUrl: 'https://api.stage.ecomapp.example.com',
  defaultTimeout: 30_000,
  navigationTimeout: 45_000,
  retries: 2,
  workers: 2,
};

export default config;
