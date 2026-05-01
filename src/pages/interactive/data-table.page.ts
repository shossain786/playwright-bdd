import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class DataTablePage extends BasePage {
  private table = () => this.page.locator('table').first()
  private tableRows = () => this.page.locator('table tbody tr')
  private addRowButton = () => this.page.getByRole('button', { name: /add row/i })
  private deleteSelectedButton = () =>
    this.page.getByRole('button', { name: /delete selected/i })
  private firstRowCheckbox = () =>
    this.page.locator('table tbody tr:first-child input[type="checkbox"]')
  private firstRowEditButton = () =>
    this.page.locator('table tbody tr:first-child').getByRole('button', { name: /edit/i })

  constructor(page: Page) {
    super(page)
  }

  async isTableVisible(): Promise<boolean> {
    return this.helper.isVisible(this.table())
  }

  async getRowCount(): Promise<number> {
    return this.tableRows().count()
  }

  async clickAddRow(): Promise<void> {
    await this.helper.waitAndClick(this.addRowButton())
  }

  async selectFirstRow(): Promise<void> {
    await this.firstRowCheckbox().check()
  }

  async clickDeleteSelected(): Promise<void> {
    await this.helper.waitAndClick(this.deleteSelectedButton())
  }

  async clickFirstRowEdit(): Promise<void> {
    await this.helper.waitAndClick(this.firstRowEditButton())
  }

  async isFirstRowEditable(): Promise<boolean> {
    const firstRow = this.page.locator('table tbody tr:first-child')
    return (
      (await this.helper.isVisible(firstRow.locator('input[type="text"]').first(), 3000)) ||
      (await this.helper.isVisible(firstRow.locator('[contenteditable]').first(), 3000))
    )
  }

  async clickColumnHeader(name: string): Promise<void> {
    await this.page.getByRole('columnheader', { name }).click()
  }
}
