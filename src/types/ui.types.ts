export interface NavigationOptions {
  waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' | 'commit';
  timeout?: number;
}

export interface ScreenshotOptions {
  fullPage?: boolean;
  path?: string;
}

export interface SelectOption {
  label?: string;
  value?: string;
  index?: number;
}
