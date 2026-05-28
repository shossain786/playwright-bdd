import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export interface Step1Data { name: string; email: string }
export interface Step2Data { address: string; city: string; zip: string; country: string }
export interface Step3Data { cardNumber: string; cardName: string; expiry: string; cvv: string }

export class MultiStepCheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page)
  }

  async fillStep1(data: Step1Data): Promise<void> {
    const parts = data.name.trim().split(/\s+/)
    const firstName = parts[0] ?? data.name
    const lastName = parts.slice(1).join(' ') || firstName
    await this.helper.waitAndFill(this.page.getByTestId('ms-firstname'), firstName)
    await this.helper.waitAndFill(this.page.getByTestId('ms-lastname'), lastName)
    await this.helper.waitAndFill(this.page.getByTestId('ms-email'), data.email)
  }

  async fillStep2(data: Step2Data): Promise<void> {
    await this.helper.waitAndFill(this.page.getByTestId('ms-address'), data.address)
    await this.helper.waitAndFill(this.page.getByTestId('ms-city'), data.city)
    await this.helper.waitAndFill(this.page.getByTestId('ms-zip'), data.zip)
    await this.page.getByTestId('ms-country-select').selectOption({ value: data.country })
  }

  async fillStep3(data: Step3Data): Promise<void> {
    await this.helper.waitAndFill(this.page.getByTestId('ms-cardname'), data.cardName)
    await this.helper.waitAndFill(this.page.getByTestId('ms-cardnumber'), data.cardNumber)
    await this.helper.waitAndFill(this.page.getByTestId('ms-expiry'), data.expiry)
    await this.helper.waitAndFill(this.page.getByTestId('ms-cvv'), data.cvv)
  }

  async clickNext(): Promise<void> {
    for (const id of ['step1-next-btn', 'step2-next-btn', 'step3-next-btn']) {
      const btn = this.page.getByTestId(id)
      if (await btn.isVisible()) {
        await btn.click()
        return
      }
    }
  }

  async clickBack(): Promise<void> {
    for (const id of ['step2-back-btn', 'step3-back-btn', 'step4-back-btn']) {
      const btn = this.page.getByTestId(id)
      if (await btn.isVisible()) {
        await btn.click()
        return
      }
    }
  }

  async submitOrder(): Promise<void> {
    await this.page.getByTestId('terms-checkbox').check()
    await this.page.getByTestId('submit-order-btn').click()
  }

  async isConfirmationVisible(): Promise<boolean> {
    return this.helper.isVisible(this.page.getByTestId('order-success-title'))
  }

  async hasStep1Errors(): Promise<boolean> {
    return this.helper.isVisible(
      this.page.locator('[data-testid="step1-error"]'),
      3000
    )
  }

  async isStepIndicatorActive(step: number): Promise<boolean> {
    const dot = this.page.getByTestId(`step-dot-${step}`)
    const cls = await dot.getAttribute('class')
    return cls?.includes('active') ?? false
  }

  async isNextButtonVisible(): Promise<boolean> {
    for (const id of ['step1-next-btn', 'step2-next-btn', 'step3-next-btn']) {
      if (await this.page.getByTestId(id).isVisible()) return true
    }
    return false
  }
}
