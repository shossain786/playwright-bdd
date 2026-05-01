import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { TabsPage } from '../../pages/ui-components/tabs.page'

When('I click the {string} tab', async function (this: CustomWorld, tabName: string) {
  const page = new TabsPage(this.page)
  await page.clickTab(tabName)
})

Then('the {string} tab should be active', async function (this: CustomWorld, tabName: string) {
  const page = new TabsPage(this.page)
  expect(await page.isTabActive(tabName)).toBe(true)
})

Then('the {string} tab panel should be visible', async function (this: CustomWorld, tabName: string) {
  const page = new TabsPage(this.page)
  expect(await page.isTabPanelVisible(tabName)).toBe(true)
})
