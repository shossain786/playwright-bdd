import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class WebTablePage extends BasePage {
  private table = () => this.page.locator('[data-testid="user-table"]')
  private tableHeaders = () => this.page.locator('[data-testid="user-table"] thead th')
  private tableRows = () => this.page.locator('[data-testid="user-table"] tbody tr')
  private addRowButton = () => this.page.locator('[data-testid="add-row-btn"]')
  private deleteButton = () => this.page.locator('[data-testid="delete-row-btn"]')
  private selectAllCheckbox = () => this.page.locator('[data-testid="select-all-checkbox"]')

  constructor(page: Page) {
    super(page)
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
      this.page.locator('[data-testid="user-table"] tbody td').filter({ hasText: text }).first()
    )
  }

  async clickColumnHeader(name: string): Promise<void> {
    await this.page.locator(`th[data-sort="${name.toLowerCase()}"]`).click()
  }

  async getNameColumnCellTexts(): Promise<string[]> {
    const cells = this.page.locator('[data-testid="user-table"] tbody tr td:nth-child(2)')
    const count = await cells.count()
    const texts: string[] = []
    for (let i = 0; i < count; i++) {
      texts.push((await cells.nth(i).textContent()) ?? '')
    }
    return texts
  }

  async clickAddRow(): Promise<void> {
    await this.helper.waitAndClick(this.addRowButton())
  }

  async selectFirstRow(): Promise<void> {
    await this.tableRows().first().locator('input[type="checkbox"]').check()
  }

  async clickDelete(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept())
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
