import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export interface Step1Data {
  name: string
  email: string
}

export interface Step2Data {
  address: string
  city: string
}

export interface Step3Data {
  cardNumber: string
}

export class MultiStepCheckoutPage extends BasePage {
  private nextButton = () =>
    this.page.getByRole('button', { name: /next|proceed|continue/i })
  private backButton = () =>
    this.page.getByRole('button', { name: /back|previous/i })
  private submitButton = () =>
    this.page.getByRole('button', { name: /submit|place order|confirm/i })
  private confirmationMessage = () =>
    this.page.getByText(/order confirmed|success|thank you/i).first()
  private step1Errors = () =>
    this.page.locator('[class*="error"],[class*="invalid"]').first()
  private stepIndicator = (step: number) =>
    this.page.locator(`[class*="step"]`).filter({ hasText: String(step) }).first()

  constructor(page: Page) {
    super(page)
  }

  async fillStep1(data: Step1Data): Promise<void> {
    await this.helper.waitAndFill(
      this.page.getByLabel(/full name|name/i).first(),
      data.name
    )
    await this.helper.waitAndFill(
      this.page.getByLabel(/email/i).first(),
      data.email
    )
  }

  async fillStep2(data: Step2Data): Promise<void> {
    await this.helper.waitAndFill(
      this.page.getByLabel(/address/i).first(),
      data.address
    )
    await this.helper.waitAndFill(
      this.page.getByLabel(/city/i).first(),
      data.city
    )
  }

  async fillStep3(data: Step3Data): Promise<void> {
    await this.helper.waitAndFill(
      this.page.getByLabel(/card number/i).first(),
      data.cardNumber
    )
  }

  async clickNext(): Promise<void> {
    await this.helper.waitAndClick(this.nextButton())
  }

  async clickBack(): Promise<void> {
    await this.helper.waitAndClick(this.backButton())
  }

  async submitOrder(): Promise<void> {
    await this.helper.waitAndClick(this.submitButton())
  }

  async isConfirmationVisible(): Promise<boolean> {
    return this.helper.isVisible(this.confirmationMessage())
  }

  async hasStep1Errors(): Promise<boolean> {
    return this.helper.isVisible(this.step1Errors(), 3000)
  }

  async isStepIndicatorActive(step: number): Promise<boolean> {
    return this.helper.isVisible(this.stepIndicator(step), 3000)
  }

  async isNextButtonVisible(): Promise<boolean> {
    return this.helper.isVisible(this.nextButton(), 3000)
  }
}
