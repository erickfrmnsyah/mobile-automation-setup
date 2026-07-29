import loginPage from '../pageobjects/login.page'

export class LoginAction {
    async enterUsername(username) {
        await loginPage.usernameInput.waitForDisplayed({ timeout: 10000 })
        await loginPage.usernameInput.setValue(username)
    }

    async enterPassword(password) {
        await loginPage.passwordInput.waitForDisplayed({ timeout: 10000 })
        await loginPage.passwordInput.setValue(password)
    }

    async tapLogin() {
        await loginPage.loginButton.waitForDisplayed({ timeout: 10000 })
        await loginPage.loginButton.click()
    }

    async login(username, password) {
        await this.enterUsername(username)
        await this.enterPassword(password)
        await this.tapLogin()
    }

    async waitForErrorMessage() {
        await loginPage.errorMessage.waitForDisplayed({ timeout: 10000 })
        return await loginPage.errorMessage.isDisplayed()
    }

    async getErrorMessageText() {
        return await loginPage.errorMessage.getText()
    }

    async waitForProducts() {
        await loginPage.productsTitle.waitForDisplayed({ timeout: 10000 })
        return await loginPage.productsTitle.isDisplayed()
    }

    async isOnLoginPage() {
        await loginPage.loginButton.waitForDisplayed({ timeout: 10000 })
        return await loginPage.loginButton.isDisplayed()
    }
}

export default new LoginAction()