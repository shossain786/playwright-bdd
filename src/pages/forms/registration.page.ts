import { Page } from '@playwright/test'
import { BasePage } from '../base.page'

export class RegistrationPage extends BasePage {
  private firstNameInput = () => this.page.getByLabel(/first name/i)
  private lastNameInput = () => this.page.getByLabel(/last name/i)
  private emailInput = () => this.page.getByLabel(/email/i)
  private phoneInput = () => this.page.getByLabel(/phone/i)
  private countrySelect = () => this.page.getByLabel(/country/i)
  private bioTextarea = () => this.page.getByLabel(/bio/i)
  private registerButton = () => this.page.getByRole('button', { name: /register|submit/i })
  private successMessage = () =>
    this.page.getByText(/registration successful|registered|thank you/i).first()
  private validationErrors = () =>
    this.page.locator('[class*="error"],[class*="invalid"],[class*="required"]')

  constructor(page: Page) {
    super(page)
  }

  async fillFirstName(value: string): Promise<void> {
    await this.helper.waitAndFill(this.firstNameInput(), value)
  }

  async fillLastName(value: string): Promise<void> {
    await this.helper.waitAndFill(this.lastNameInput(), value)
  }

  async fillEmail(value: string): Promise<void> {
    await this.helper.waitAndFill(this.emailInput(), value)
  }

  async fillPhone(value: string): Promise<void> {
    await this.helper.waitAndFill(this.phoneInput(), value)
  }

  async selectCountry(country: string): Promise<void> {
    await this.countrySelect().selectOption({ label: country })
  }

  async getSelectedCountry(): Promise<string> {
    return this.countrySelect().inputValue()
  }

  async selectGender(gender: string): Promise<void> {
    await this.page.getByLabel(gender, { exact: true }).check()
  }

  async isGenderSelected(gender: string): Promise<boolean> {
    return this.page.getByLabel(gender, { exact: true }).isChecked()
  }

  async selectInterest(interest: string): Promise<void> {
    await this.page.getByLabel(interest, { exact: true }).check()
  }

  async isInterestChecked(interest: string): Promise<boolean> {
    return this.page.getByLabel(interest, { exact: true }).isChecked()
  }

  async fillBio(value: string): Promise<void> {
    await this.helper.waitAndFill(this.bioTextarea(), value)
  }

  async submit(): Promise<void> {
    await this.helper.waitAndClick(this.registerButton())
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return this.helper.isVisible(this.successMessage())
  }

  async hasValidationErrors(): Promise<boolean> {
    return (await this.validationErrors().count()) > 0
  }
}
