import checkoutPage from '../pageobjects/checkout.page'
import cartPage from '../pageobjects/cart.page'
import productPage from '../pageobjects/product.page'
import productAction from './product.action'
import cartAction from './cart.action'

async function safeHideKeyboard() {
    try {
        const isShown = await driver.isKeyboardShown().catch(() => false)
        if (isShown) {
            await driver.hideKeyboard().catch(() => {})
        }
    } catch (e) {}
}

export class CheckoutAction {
    async enterFirstName(firstName) {
        await checkoutPage.firstNameInput.waitForDisplayed({ timeout: 5000 })
        await checkoutPage.firstNameInput.clearValue().catch(() => {})
        if (firstName) {
            await checkoutPage.firstNameInput.setValue(firstName)
        }
        await safeHideKeyboard()
    }

    async enterLastName(lastName) {
        await checkoutPage.lastNameInput.waitForDisplayed({ timeout: 5000 })
        await checkoutPage.lastNameInput.clearValue().catch(() => {})
        if (lastName) {
            await checkoutPage.lastNameInput.setValue(lastName)
        }
        await safeHideKeyboard()
    }

    async enterPostalCode(postalCode) {
        await checkoutPage.postalCodeInput.waitForDisplayed({ timeout: 5000 })
        await checkoutPage.postalCodeInput.clearValue().catch(() => {})
        if (postalCode) {
            await checkoutPage.postalCodeInput.setValue(postalCode)
        }
        await safeHideKeyboard()
    }

    async fillInformation(firstName, lastName, postalCode) {
        await this.enterFirstName(firstName)
        await this.enterLastName(lastName)
        await this.enterPostalCode(postalCode)
    }

    async clickContinue() {
        await safeHideKeyboard()
        try {
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("CONTINUE"))')
        } catch (e) {
            try {
                await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("test-CONTINUE"))')
            } catch (err) {}
        }
        const btn = (await $('~test-CONTINUE').isDisplayed().catch(() => false))
            ? $('~test-CONTINUE')
            : $('android=new UiSelector().text("CONTINUE")')
        await btn.waitForDisplayed({ timeout: 10000 })
        await btn.click()
    }

    async clickCancelStepOne() {
        await safeHideKeyboard()
        try {
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("CANCEL"))')
        } catch (e) {
            try {
                await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("test-CANCEL"))')
            } catch (err) {}
        }
        const btn = (await $('~test-CANCEL').isDisplayed().catch(() => false))
            ? $('~test-CANCEL')
            : $('android=new UiSelector().text("CANCEL")')
        await btn.waitForDisplayed({ timeout: 10000 })
        await btn.click()
    }

    async getErrorMessage() {
        await checkoutPage.errorMessage.waitForDisplayed({ timeout: 5000 })
        return await checkoutPage.errorMessage.getText()
    }

    async isStepTwoDisplayed() {
        const stepTwoEls = await $$('//*[contains(@text, "OVERVIEW") or contains(@text, "Overview")]')
        return stepTwoEls.length > 0
    }

    async isStepOneDisplayed() {
        const stepOneEls = await $$('~test-First Name')
        return stepOneEls.length > 0
    }

    async ensureOnStepOne() {
        await safeHideKeyboard()

        // 1. Is on Step 1 Form?
        const stepOneEls = await $$('~test-First Name')
        if (stepOneEls.length > 0) {
            return
        }

        // 2. Is on Step 2 Overview?
        const stepTwoEls = await $$('//*[contains(@text, "OVERVIEW") or contains(@text, "Overview")]')
        if (stepTwoEls.length > 0) {
            await this.clickCancelStepOne()
            await browser.pause(500)
            await productAction.addBackpackToCart().catch(() => {})
            await productAction.clickCartIcon()
            await cartAction.clickCheckout()
            return
        }

        // 3. Is on Cart Page?
        const cartEls = await $$('//*[contains(@text, "CART") or contains(@text, "Cart")]')
        if (cartEls.length > 0) {
            await cartAction.clickCheckout()
            return
        }

        // 4. Home Page
        await productAction.addBackpackToCart().catch(() => {})
        await productAction.clickCartIcon()
        await cartAction.clickCheckout()
    }

    async getItemTotalText() {
        try {
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().textContains("Item total"))')
        } catch (e) {}
        const btn = checkoutPage.itemTotal
        await btn.waitForDisplayed({ timeout: 10000 })
        return await btn.getText()
    }

    async getTaxText() {
        try {
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().textContains("Tax"))')
        } catch (e) {}
        const btn = checkoutPage.tax
        await btn.waitForDisplayed({ timeout: 10000 })
        return await btn.getText()
    }

    async getTotalText() {
        try {
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().textContains("Total"))')
        } catch (e) {}
        const btn = checkoutPage.total
        await btn.waitForDisplayed({ timeout: 10000 })
        return await btn.getText()
    }

    async clickFinish() {
        await safeHideKeyboard()
        try {
            await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("FINISH"))')
        } catch (e) {
            try {
                await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("test-FINISH"))')
            } catch (err) {}
        }
        const btn = (await $('~test-FINISH').isDisplayed().catch(() => false))
            ? $('~test-FINISH')
            : $('android=new UiSelector().text("FINISH")')
        await btn.waitForDisplayed({ timeout: 10000 })
        await btn.click()
    }

    async getCompleteHeader() {
        await checkoutPage.completeHeader.waitForDisplayed({ timeout: 10000 })
        return await checkoutPage.completeHeader.getText()
    }

    async clickBackHome() {
        await checkoutPage.backHomeButton.waitForDisplayed({ timeout: 10000 })
        await checkoutPage.backHomeButton.click()
    }
}

export default new CheckoutAction()
