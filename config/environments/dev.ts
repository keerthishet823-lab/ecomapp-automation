import type { StaticEnvironmentConfig } from '../../src/types/config.types';

const config: StaticEnvironmentConfig = {
  env: 'dev',
  baseUrl: 'https://dev.ecomapp.example.com',
  apiBaseUrl: 'https://api.dev.ecomapp.example.com',
  defaultTimeout: 30_000,
  navigationTimeout: 45_000,
  retries: 1,
  workers: 4,
};

export default config;
