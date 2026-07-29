import productPage from '../pageobjects/product.page'

export class ProductAction {
    async isOnHomePage() {
        await productPage.filterButton.waitForDisplayed({ timeout: 10000 })
        return await productPage.filterButton.isDisplayed()
    }

    async isCardVisible() {
        await productPage.filterCard.waitForDisplayed({ timeout: 10000 })
        return await productPage.filterCard.isDisplayed()
    }

    async isLogoutVisible() {
        await productPage.logoutButton.waitForDisplayed({ timeout: 10000 })
        return await productPage.logoutButton.isDisplayed()
    }

    async tapFilter() {
        await productPage.filterButton.waitForDisplayed({ timeout: 10000 })
        await productPage.filterButton.click()
    }

    async tapCancel() {
        await productPage.cancelButton.waitForDisplayed({ timeout: 10000 })
        await productPage.cancelButton.click()
    }

    async tapBurgerMenu() {
        await productPage.burgerMenuButton.waitForDisplayed({ timeout: 10000 })
        await productPage.burgerMenuButton.click()
    }

    async tapCloseMenu() {
        await productPage.closeMenu.waitForDisplayed({ timeout: 10000 })
        await productPage.closeMenu.click()
    }

    async tapLogout() {
        await productPage.logoutButton.waitForDisplayed({ timeout: 10000 })
        await productPage.logoutButton.click()
    }

    async selectNameAZ() {
        await productPage.sortNameAZ.waitForDisplayed({ timeout: 10000 })
        await productPage.sortNameAZ.click()
    }

    async selectNameZA() {
        await productPage.sortNameZA.waitForDisplayed({ timeout: 10000 })
        await productPage.sortNameZA.click()
    }

    async selectPriceLowHigh() {
        await productPage.sortPriceLowHigh.waitForDisplayed({ timeout: 10000 })
        await productPage.sortPriceLowHigh.click()
    }

    async selectPriceHighLow() {
        await productPage.sortPriceHighLow.waitForDisplayed({ timeout: 10000 })
        await productPage.sortPriceHighLow.click()
    }

    async getFirstProductName() {
        await productPage.firstProductName.waitForDisplayed({ timeout: 10000 })
        return await productPage.firstProductName.getText()
    }

    async getFirstProductPrice() {
        await productPage.firstProductPrice.waitForDisplayed({ timeout: 10000 })
        return await productPage.firstProductPrice.getText()
    }

    async clickFirstProduct() {
        await productPage.firstProductName.waitForDisplayed({ timeout: 10000 })
        await productPage.firstProductName.click()
    }

    async clickBackToProducts() {
        await productPage.backToProductsButton.waitForDisplayed({ timeout: 10000 })
        await productPage.backToProductsButton.click()
    }

    async isProductDetailDisplayed() {
        await productPage.productDetailTitle.waitForDisplayed({ timeout: 10000 })
        return await productPage.productDetailTitle.isDisplayed()
    }

    async addBackpackToCart() {
        await productPage.firstAddToCartButton.waitForDisplayed({ timeout: 15000 })
        try {
            await productPage.firstAddToCartButton.scrollIntoView()
        } catch (e) {}
        await productPage.firstAddToCartButton.click()
    }

    async addSecondProductToCart() {
        await productPage.firstAddToCartButton.waitForDisplayed({ timeout: 15000 })
        try {
            await productPage.firstAddToCartButton.scrollIntoView()
        } catch (e) {}
        await productPage.firstAddToCartButton.click()
    }

    async removeBackpackFromCart() {
        await productPage.firstRemoveButton.waitForDisplayed({ timeout: 15000 })
        try {
            await productPage.firstRemoveButton.scrollIntoView()
        } catch (e) {}
        await productPage.firstRemoveButton.click()
    }

    async clickCartIcon() {
        await productPage.cartIcon.waitForDisplayed({ timeout: 10000 })
        await productPage.cartIcon.click()
    }

    async getCartBadgeCount() {
        await productPage.cartBadge.waitForDisplayed({ timeout: 10000 })
        return await productPage.cartBadge.getText()
    }

    async isCartBadgeDisplayed() {
        return await productPage.cartBadge.isDisplayed()
    }
}

export default new ProductAction()
