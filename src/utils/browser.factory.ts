import { chromium, firefox, webkit, Browser, BrowserContext, Page } from '@playwright/test'
import { config } from '../support/env'

type BrowserEngine = 'chromium' | 'firefox' | 'webkit'

export class BrowserFactory {
  static async launch(): Promise<Browser> {
    const launchers = { chromium, firefox, webkit }
    const engine =
      (config.browser as BrowserEngine) in launchers
        ? (config.browser as BrowserEngine)
        : 'chromium'
    return launchers[engine].launch({
      headless: config.headless,
      slowMo: config.slowMo
    })
  }

  static async createContextAndPage(
    browser: Browser
  ): Promise<{ context: BrowserContext; page: Page }> {
    const context = await browser.newContext({
      baseURL: config.baseUrl,
      viewport: config.viewport,
      ignoreHTTPSErrors: true
    })
    const page = await context.newPage()
    page.setDefaultTimeout(config.timeout)
    return { context, page }
  }
}
