import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { DataTablePage } from '../../pages/interactive/data-table.page'

let initialRowCount = 0

Given('I note the current data table row count', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  initialRowCount = await page.getRowCount()
})

When('I click {string} on the data table', async function (this: CustomWorld, action: string) {
  const page = new DataTablePage(this.page)
  if (/add row/i.test(action)) await page.clickAddRow()
  else if (/delete selected/i.test(action)) await page.clickDeleteSelected()
})

When('I select the first row in the data table', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  await page.selectFirstRow()
})

When('I click the edit button on the first data table row', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  await page.clickFirstRowEdit()
})

When('I click the {string} column header on the data table', async function (this: CustomWorld, column: string) {
  const page = new DataTablePage(this.page)
  await page.clickColumnHeader(column)
})

Then('the dynamic data table should be visible', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  expect(await page.isTableVisible()).toBe(true)
})

Then('the data table should have at least 1 row', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  expect(await page.getRowCount()).toBeGreaterThanOrEqual(1)
})

Then('the data table row count should have increased by 1', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  expect(await page.getRowCount()).toBe(initialRowCount + 1)
})

Then('the data table row count should have decreased by 1', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  expect(await page.getRowCount()).toBe(initialRowCount - 1)
})

Then('the first row should enter an editable state', async function (this: CustomWorld) {
  const page = new DataTablePage(this.page)
  expect(await page.isFirstRowEditable()).toBe(true)
})

Then('the data table should be sorted by name', async function (this: CustomWorld) {
  // Sort verification: check the first two visible name cells are in order
  const cells = this.page.locator('table tbody tr td:first-child')
  const count = await cells.count()
  if (count > 1) {
    const first = (await cells.nth(0).textContent()) ?? ''
    const second = (await cells.nth(1).textContent()) ?? ''
    expect(first.localeCompare(second)).toBeLessThanOrEqual(0)
  }
})
