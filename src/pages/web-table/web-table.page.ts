import { Page } from '@playwright/test'
import { BasePage } from '../base.page'
import { config } from '../../support/env'

export class WebTablePage extends BasePage {
  private table = () => this.page.locator('table').first()
  private tableHeaders = () => this.page.locator('table thead th')
  private tableRows = () => this.page.locator('table tbody tr')
  private addRowButton = () => this.page.getByRole('button', { name: /add row/i })
  private deleteButton = () => this.page.getByRole('button', { name: /delete/i }).first()
  private selectAllCheckbox = () =>
    this.page.locator('table thead input[type="checkbox"]')

  constructor(page: Page) {
    super(page)
  }

  async navigateToWebTable(): Promise<void> {
    await this.page.goto(`${config.baseUrl}/table`)
    await this.page.waitForLoadState('networkidle')
  }

  async isTableVisible(): Promise<boolean> {
    return this.helper.isVisible(this.table())
  }

  async getHeaderCount(): Promise<number> {
    return this.tableHeaders().count()
  }

  async getRowCount(): Promise<number> {
    return this.tableRows().count()
  }

  async tableContainsText(text: string): Promise<boolean> {
    return this.helper.isVisible(
      this.page.getByRole('cell', { name: text }).first()
    )
  }

  async clickColumnHeader(name: string): Promise<void> {
    await this.page.getByRole('columnheader', { name }).click()
  }

  async getFirstColumnCellText(): Promise<string> {
    return (await this.tableRows().first().locator('td').first().textContent()) ?? ''
  }

  async clickAddRow(): Promise<void> {
    await this.helper.waitAndClick(this.addRowButton())
  }

  async selectFirstRow(): Promise<void> {
    await this.tableRows().first().locator('input[type="checkbox"]').check()
  }

  async clickDelete(): Promise<void> {
    await this.helper.waitAndClick(this.deleteButton())
  }

  async clickSelectAll(): Promise<void> {
    await this.helper.waitAndClick(this.selectAllCheckbox())
  }

  async areAllRowsSelected(): Promise<boolean> {
    const checkboxes = this.tableRows().locator('input[type="checkbox"]')
    const total = await checkboxes.count()
    for (let i = 0; i < total; i++) {
      if (!(await checkboxes.nth(i).isChecked())) return false
    }
    return total > 0
  }
}
