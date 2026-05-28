import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class ButtonsPage extends BasePage {
  private clickMeButton = () => this.page.getByTestId('click-btn')
  private doubleClickButton = () => this.page.getByRole('button', { name: /double click/i })
  private rightClickButton = () => this.page.getByRole('button', { name: /right click/i })
  private disabledButton = () => this.page.getByRole('button', { name: /disabled button/i })
  private enableToggleButton = () => this.page.getByTestId('toggle-enable-btn')
  private clickResult = () => this.page.locator('[data-testid="button-alert"]')

  constructor(page: Page) {
    super(page)
  }

  async singleClick(): Promise<void> {
    await this.helper.waitAndClick(this.clickMeButton())
  }

  async doubleClick(): Promise<void> {
    await this.doubleClickButton().dblclick()
  }

  async rightClick(): Promise<void> {
    await this.rightClickButton().click({ button: 'right' })
  }

  async isDisabled(): Promise<boolean> {
    return this.disabledButton().isDisabled()
  }

  async clickEnableToggle(): Promise<void> {
    await this.helper.waitAndClick(this.enableToggleButton())
  }

  async isClickResultVisible(): Promise<boolean> {
    return this.helper.isVisible(this.clickResult())
  }

  async isContextMenuVisible(): Promise<boolean> {
    return this.helper.isVisible(
      this.page.locator('[class*="context"],[role="menu"],[id*="context"]').first()
    )
  }
}
