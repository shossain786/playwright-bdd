import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { WebTablePage } from '../../pages/web-table/web-table.page'

let initialWebTableRowCount = 0

Given('I note the current web table row count', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  initialWebTableRowCount = await page.getRowCount()
})

When('I click the {string} column header on the web table', async function (this: CustomWorld, column: string) {
  const page = new WebTablePage(this.page)
  await page.clickColumnHeader(column)
})

When('I click {string} on the web table', async function (this: CustomWorld, action: string) {
  const page = new WebTablePage(this.page)
  if (/add row/i.test(action)) await page.clickAddRow()
})

When('I select a web table row and click delete', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  await page.selectFirstRow()
  await page.clickDelete()
})

When('I click the select all checkbox on the web table', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  await page.clickSelectAll()
})

Then('the web table should be visible', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  expect(await page.isTableVisible()).toBe(true)
})

Then('the web table should have column headers', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  expect(await page.getHeaderCount()).toBeGreaterThan(0)
})

Then('the web table should contain the name {string}', async function (this: CustomWorld, name: string) {
  const page = new WebTablePage(this.page)
  expect(await page.tableContainsText(name)).toBe(true)
})

Then('the web table should be sorted by name alphabetically', async function (this: CustomWorld) {
  const cells = this.page.locator('table tbody tr td:first-child')
  const count = await cells.count()
  if (count > 1) {
    const first = (await cells.nth(0).textContent()) ?? ''
    const second = (await cells.nth(1).textContent()) ?? ''
    expect(first.localeCompare(second)).toBeLessThanOrEqual(0)
  }
})

Then('the web table row count should have increased by 1', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  expect(await page.getRowCount()).toBe(initialWebTableRowCount + 1)
})

Then('the web table row count should have decreased by 1', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  expect(await page.getRowCount()).toBe(initialWebTableRowCount - 1)
})

Then('all web table rows should be selected', async function (this: CustomWorld) {
  const page = new WebTablePage(this.page)
  expect(await page.areAllRowsSelected()).toBe(true)
})
