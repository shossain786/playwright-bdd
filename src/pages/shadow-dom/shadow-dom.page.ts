import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class ShadowDomPage extends BasePage {
  private shadowHost = () => this.page.locator('[data-testid="simple-shadow-host"]')
  private shadowInput = () => this.page.locator('[data-testid="simple-shadow-host"] input')
  private shadowButton = () => this.page.locator('[data-testid="simple-shadow-host"] button')

  constructor(page: Page) {
    super(page)
  }

  async isShadowHostPresent(): Promise<boolean> {
    return this.helper.isVisible(this.shadowHost())
  }

  async getShadowText(): Promise<string> {
    return this.page.evaluate(() => {
      const host = document.getElementById('simpleShadowHost')
      return host?.shadowRoot?.textContent ?? ''
    })
  }

  async hasShadowContent(): Promise<boolean> {
    const text = await this.getShadowText()
    return text.trim().length > 0
  }

  async typeInShadowInput(text: string): Promise<void> {
    await this.shadowInput().fill(text)
  }

  async getShadowInputValue(): Promise<string> {
    return this.shadowInput().inputValue()
  }

  async clickShadowButton(): Promise<void> {
    await this.page.evaluate(() => { delete (window as any).__shadowBtnMsg })
    this.page.once('dialog', async (dialog) => {
      const msg = dialog.message()
      await dialog.accept()
      await this.page.evaluate((m: string) => { (window as any).__shadowBtnMsg = m }, msg)
    })
    await this.shadowButton().click()
  }

  async getShadowButtonResult(): Promise<string> {
    await this.page.waitForFunction(
      () => typeof (window as any).__shadowBtnMsg === 'string',
      { timeout: 5000 }
    )
    return this.page.evaluate(() => (window as any).__shadowBtnMsg ?? '')
  }
}
