import cartPage from '../pageobjects/cart.page'

export class CartAction {
    async isOnCartPage() {
        return await cartPage.cartTitle.isDisplayed().catch(() => false)
    }

    async getCartItemsCount() {
        const isCart = await this.isOnCartPage()
        if (!isCart) return 0
        await browser.pause(500)
        const items = await cartPage.cartItems
        return items.length
    }

    async getFirstItemName() {
        await cartPage.firstItemTitle.waitForDisplayed({ timeout: 10000 })
        return await cartPage.firstItemTitle.getText()
    }

    async removeItem() {
        await cartPage.removeButton.waitForDisplayed({ timeout: 10000 })
        await cartPage.removeButton.click()
    }

    async clickContinueShopping() {
        await cartPage.continueShoppingButton.waitForDisplayed({ timeout: 10000 })
        await cartPage.continueShoppingButton.click()
    }

    async clickCheckout() {
        await cartPage.checkoutButton.waitForDisplayed({ timeout: 10000 })
        await cartPage.checkoutButton.click()
    }
}

export default new CartAction()
