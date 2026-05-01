import { Page } from '@playwright/test'
import { config } from '../support/env'
import { ElementHelper } from '../utils/element.helper'

export abstract class BasePage {
  protected page: Page
  protected helper = ElementHelper

  constructor(page: Page) {
    this.page = page
  }

  async navigate(path = ''): Promise<void> {
    await this.page.goto(`${config.baseUrl}${path}`)
    await this.page.waitForLoadState('load')
  }

  async getTitle(): Promise<string> {
    return this.page.title()
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url()
  }

  async scrollToSection(sectionId: string): Promise<void> {
    await this.page.locator(`#${sectionId}`).scrollIntoViewIfNeeded()
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return this.page.screenshot({
      path: `reports/screenshots/${name}.png`,
      fullPage: true
    })
  }
}
