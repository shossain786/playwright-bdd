import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber'
import { Browser } from '@playwright/test'
import * as fs from 'fs'
import { BrowserFactory } from '../utils/browser.factory'
import { config } from './env'
import { CustomWorld } from './world'

setDefaultTimeout(config.timeout)

let browser: Browser

BeforeAll(async () => {
  ;['reports/html', 'reports/json', 'reports/screenshots'].forEach((dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  })
  browser = await BrowserFactory.launch()
})

Before(async function (this: CustomWorld, scenario) {
  this.scenarioName = scenario.pickle.name
  this.browser = browser
  const { context, page } = await BrowserFactory.createContextAndPage(browser)
  this.context = context
  this.page = page
})

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const safeName = this.scenarioName.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_-]/g, '')
    const screenshot = await this.page.screenshot({
      path: `reports/screenshots/${safeName}_${Date.now()}.png`,
      fullPage: true
    })
    await this.attach(screenshot, 'image/png')
  }
  await this.page.close()
  await this.context.close()
  // browser stays alive for the next scenario
})

AfterAll(async () => {
  await browser?.close()
})
