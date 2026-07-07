import type { Page } from '@playwright/test';
import type { EnvironmentConfig } from '../../types/config.types';
import type { NavigationOptions } from '../../types/ui.types';

export abstract class BasePage {
  constructor(
    protected readonly page: Page,
    protected readonly config: EnvironmentConfig,
  ) {}

  abstract get url(): string;

  async goto(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('domcontentloaded');
  }

  protected async navigate(path: string, options?: NavigationOptions): Promise<void> {
    await this.page.goto(path, options);
  }

  protected async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
