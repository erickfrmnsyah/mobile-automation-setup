import homePage from '../pageobjects/home.page'

export class HomeAction {
    async isOnHomePage() {
        await homePage.filterButton.waitForDisplayed({ timeout: 10000 })
        return await homePage.filterButton.isDisplayed()
    }
    
    async isCardVisible() {
        await homePage.filterCard.waitForDisplayed({ timeout: 10000 })
        return await homePage.filterCard.isDisplayed()
    }

    async isLogoutVisible() {
        await homePage.logoutButton.waitForDisplayed({ timeout: 10000 })
        return await homePage.logoutButton.isDisplayed()
    }

    async tapFilter() {
        await homePage.filterButton.click()
    }

    async tapCancel() {
        await homePage.CancelButton.click()
    }

    async tapBurgerMenu() {
        await homePage.burgerMenuButton.click()
    }

    async tapCloseMenu() {
        await homePage.closeMenu.click()
    }

    async tapLogout() {
        await homePage.logoutButton.click()
    }

     async selectNameAZ() {
        await homePage.sortNameAZ.click()
    }

    async selectNameZA() {
        await homePage.sortNameZA.click()
    }

    async selectPriceLowHigh() {
        await homePage.sortPriceLowHigh.click()
    }

    async selectPriceHighLow() {
        await homePage.sortPriceHighLow.click()
    }

    async getFirstProductName() {
        return await homePage.firstProductName.getText()
    }

    async getFirstProductPrice() {
    return await homePage.firstProductPrice.getText()
    }

}

export default new HomeAction()