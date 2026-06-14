import { Given } from '@cucumber/cucumber'
import { config } from '../../support/env'
import { CustomWorld } from '../../support/world'

Given('I am on the practice hub homepage', async function (this: CustomWorld) {
  await this.page.goto(config.baseUrl)
  await this.page.waitForLoadState('domcontentloaded')
})

Given('I navigate to the forms section', async function (this: CustomWorld) {
  await this.page.locator('a[data-testid="nav-forms"]').click()
  await this.page.waitForLoadState('domcontentloaded')
})

Given('I navigate to the interactive elements section', async function (this: CustomWorld) {
  await this.page.locator('a[data-testid="nav-elements"]').click()
  await this.page.waitForLoadState('domcontentloaded')
})

Given('I navigate to the modern UI section', async function (this: CustomWorld) {
  await this.page.locator('a[data-testid="nav-modern"]').click()
  await this.page.waitForLoadState('domcontentloaded')
})

Given('I navigate to the advanced section', async function (this: CustomWorld) {
  await this.page.locator('a[data-testid="nav-advanced"]').click()
  await this.page.waitForLoadState('domcontentloaded')
})

Given('I navigate to the shadow DOM section', async function (this: CustomWorld) {
  await this.page.locator('a[data-testid="nav-shadow"]').click()
  await this.page.waitForLoadState('domcontentloaded')
})

Given('I am on the web table page', async function (this: CustomWorld) {
  await this.page.goto(config.baseUrl)
  await this.page.waitForLoadState('domcontentloaded')
  await this.page.locator('a[data-testid="nav-elements"]').click()
  await this.page.waitForLoadState('domcontentloaded')
})
