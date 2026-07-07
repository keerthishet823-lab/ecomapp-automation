import type { StaticEnvironmentConfig } from '../../src/types/config.types';

const config: StaticEnvironmentConfig = {
  env: 'prod',
  baseUrl: 'https://ecomapp.example.com',
  apiBaseUrl: 'https://api.ecomapp.example.com',
  defaultTimeout: 45_000,
  navigationTimeout: 60_000,
  retries: 2,
  workers: 2,
};

export default config;
