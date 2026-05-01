import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class TabsPage extends BasePage {
  private tab = (name: string) =>
    this.page.getByRole('tab', { name }).or(
      this.page.locator(`[class*="tab"]`).filter({ hasText: name })
    )

  constructor(page: Page) {
    super(page)
  }

  async clickTab(name: string): Promise<void> {
    await this.helper.waitAndClick(this.tab(name))
  }

  async isTabActive(name: string): Promise<boolean> {
    const tabEl = this.tab(name)
    const ariaSelected = await tabEl.getAttribute('aria-selected')
    const classes = (await tabEl.getAttribute('class')) ?? ''
    return ariaSelected === 'true' || classes.includes('active')
  }

  async isTabPanelVisible(name: string): Promise<boolean> {
    const panel = this.page
      .getByRole('tabpanel')
      .filter({ hasText: name })
      .or(this.page.locator(`[class*="tab-content"]`).filter({ hasText: name }))
    return this.helper.isVisible(panel.first())
  }
}
