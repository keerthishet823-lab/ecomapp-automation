import type { StaticEnvironmentConfig } from '../../src/types/config.types';

const config: StaticEnvironmentConfig = {
  env: 'local',
  baseUrl: 'http://localhost:3000',
  apiBaseUrl: 'http://localhost:8000',
  defaultTimeout: 30_000,
  navigationTimeout: 30_000,
  retries: 0,
  workers: 4,
};

export default config;
