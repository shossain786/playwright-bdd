import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class ShadowDomPage extends BasePage {
  private shadowHost = () =>
    this.page
      .locator('shadow-host,[class*="shadow-host"],[id*="shadow"]')
      .first()

  constructor(page: Page) {
    super(page)
  }

  async isShadowHostPresent(): Promise<boolean> {
    return this.helper.isVisible(this.shadowHost())
  }

  async getShadowText(): Promise<string> {
    return this.page.evaluate(() => {
      const host = document.querySelector(
        'shadow-host, [class*="shadow-host"], [id*="shadow"]'
      )
      return host?.shadowRoot?.textContent ?? ''
    })
  }

  async hasShadowContent(): Promise<boolean> {
    const text = await this.getShadowText()
    return text.trim().length > 0
  }

  async typeInShadowInput(text: string): Promise<void> {
    await this.page.evaluate((inputText: string) => {
      const host = document.querySelector(
        'shadow-host, [class*="shadow-host"], [id*="shadow"]'
      )
      const input = host?.shadowRoot?.querySelector('input') as HTMLInputElement | null
      if (input) {
        input.value = inputText
        input.dispatchEvent(new Event('input', { bubbles: true }))
        input.dispatchEvent(new Event('change', { bubbles: true }))
      }
    }, text)
  }

  async getShadowInputValue(): Promise<string> {
    return this.page.evaluate(() => {
      const host = document.querySelector(
        'shadow-host, [class*="shadow-host"], [id*="shadow"]'
      )
      const input = host?.shadowRoot?.querySelector('input') as HTMLInputElement | null
      return input?.value ?? ''
    })
  }

  async clickShadowButton(): Promise<void> {
    await this.page.evaluate(() => {
      const host = document.querySelector(
        'shadow-host, [class*="shadow-host"], [id*="shadow"]'
      )
      const button = host?.shadowRoot?.querySelector('button') as HTMLButtonElement | null
      button?.click()
    })
  }

  async getShadowButtonResult(): Promise<string> {
    return this.page.evaluate(() => {
      const host = document.querySelector(
        'shadow-host, [class*="shadow-host"], [id*="shadow"]'
      )
      return host?.shadowRoot?.querySelector('[class*="result"],[id*="result"]')?.textContent ?? ''
    })
  }
}
