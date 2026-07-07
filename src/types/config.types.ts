export type Environment = 'local' | 'dev' | 'qa' | 'stage' | 'prod';

export interface Credentials {
  adminEmail: string;
  adminPassword: string;
}

export interface EnvironmentConfig {
  env: Environment;
  baseUrl: string;
  apiBaseUrl: string;
  defaultTimeout: number;
  navigationTimeout: number;
  retries: number;
  workers: number;
  credentials: Credentials;
}

export type StaticEnvironmentConfig = Omit<EnvironmentConfig, 'credentials'>;
