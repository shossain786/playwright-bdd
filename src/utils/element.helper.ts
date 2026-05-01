import { Locator } from '@playwright/test'

export class ElementHelper {
  static async waitAndClick(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' })
    await locator.click()
  }

  static async waitAndFill(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' })
    await locator.fill(value)
  }

  static async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' })
    return (await locator.textContent()) ?? ''
  }

  static async isVisible(locator: Locator, timeout = 5000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout })
      return true
    } catch {
      return false
    }
  }

  static async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded()
  }

  static async getAttribute(locator: Locator, attr: string): Promise<string> {
    return (await locator.getAttribute(attr)) ?? ''
  }
}
