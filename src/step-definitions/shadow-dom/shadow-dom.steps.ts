import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../../support/world'
import { ShadowDomPage } from '../../pages/shadow-dom/shadow-dom.page'

Then('the shadow DOM host should be present', async function (this: CustomWorld) {
  const page = new ShadowDomPage(this.page)
  expect(await page.isShadowHostPresent()).toBe(true)
})

Then('shadow DOM content should be visible', async function (this: CustomWorld) {
  const page = new ShadowDomPage(this.page)
  expect(await page.hasShadowContent()).toBe(true)
})

When('I type {string} into the shadow DOM input', async function (this: CustomWorld, text: string) {
  const page = new ShadowDomPage(this.page)
  await page.typeInShadowInput(text)
})

Then('the shadow DOM input should contain {string}', async function (this: CustomWorld, text: string) {
  const page = new ShadowDomPage(this.page)
  const value = await page.getShadowInputValue()
  expect(value).toContain(text)
})

When('I click the button inside the shadow DOM', async function (this: CustomWorld) {
  const page = new ShadowDomPage(this.page)
  await page.clickShadowButton()
})

Then('the shadow DOM button interaction should be registered', async function (this: CustomWorld) {
  const page = new ShadowDomPage(this.page)
  const result = await page.getShadowButtonResult()
  expect(result.length).toBeGreaterThan(0)
})
