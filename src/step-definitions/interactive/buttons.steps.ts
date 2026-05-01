import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { ButtonsPage } from '../../pages/interactive/buttons.page'

When('I single click the {string} button', async function (this: CustomWorld, _name: string) {
  const page = new ButtonsPage(this.page)
  await page.singleClick()
})

When('I double click the {string} button', async function (this: CustomWorld, _name: string) {
  const page = new ButtonsPage(this.page)
  await page.doubleClick()
})

When('I right click the {string} button', async function (this: CustomWorld, _name: string) {
  const page = new ButtonsPage(this.page)
  await page.rightClick()
})

When('I click the enable toggle button', async function (this: CustomWorld) {
  const page = new ButtonsPage(this.page)
  await page.clickEnableToggle()
})

Then('I should see a single click confirmation', async function (this: CustomWorld) {
  const page = new ButtonsPage(this.page)
  expect(await page.isClickResultVisible()).toBe(true)
})

Then('I should see a double click confirmation', async function (this: CustomWorld) {
  const page = new ButtonsPage(this.page)
  expect(await page.isClickResultVisible()).toBe(true)
})

Then('a context menu should appear', async function (this: CustomWorld) {
  const page = new ButtonsPage(this.page)
  expect(await page.isContextMenuVisible()).toBe(true)
})

Then('the {string} should be in a disabled state', async function (this: CustomWorld, _name: string) {
  const page = new ButtonsPage(this.page)
  expect(await page.isDisabled()).toBe(true)
})

Then('the previously disabled button should become enabled', async function (this: CustomWorld) {
  const page = new ButtonsPage(this.page)
  expect(await page.isDisabled()).toBe(false)
})
