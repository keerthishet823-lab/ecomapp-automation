import type { Environment, EnvironmentConfig } from '../types/config.types';
import local from '../../config/environments/local';
import dev from '../../config/environments/dev';
import qa from '../../config/environments/qa';
import stage from '../../config/environments/stage';
import prod from '../../config/environments/prod';

const ENV_CONFIGS = { local, dev, qa, stage, prod } as const;

export class EnvironmentManager {
  private static instance: EnvironmentConfig | null = null;

  static getConfig(): EnvironmentConfig {
    if (this.instance) return this.instance;

    const env = (process.env.TEST_ENV ?? 'local') as Environment;
    const staticConfig = ENV_CONFIGS[env];

    if (!staticConfig) {
      throw new Error(
        `Invalid TEST_ENV: "${env}". Valid values: ${Object.keys(ENV_CONFIGS).join(', ')}`,
      );
    }

    this.instance = {
      ...staticConfig,
      baseUrl: process.env.BASE_URL ?? staticConfig.baseUrl,
      apiBaseUrl: process.env.API_BASE_URL ?? staticConfig.apiBaseUrl,
      credentials: {
        adminEmail: process.env.ADMIN_EMAIL ?? '',
        adminPassword: process.env.ADMIN_PASSWORD ?? '',
      },
    };

    return this.instance;
  }
}
