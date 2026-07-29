import productAction from './product.action'

export class HomeAction {
    async isOnHomePage() { return productAction.isOnHomePage() }
    async isCardVisible() { return productAction.isCardVisible() }
    async isLogoutVisible() { return productAction.isLogoutVisible() }
    async tapFilter() { return productAction.tapFilter() }
    async tapCancel() { return productAction.tapCancel() }
    async tapBurgerMenu() { return productAction.tapBurgerMenu() }
    async tapCloseMenu() { return productAction.tapCloseMenu() }
    async tapLogout() { return productAction.tapLogout() }
    async selectNameAZ() { return productAction.selectNameAZ() }
    async selectNameZA() { return productAction.selectNameZA() }
    async selectPriceLowHigh() { return productAction.selectPriceLowHigh() }
    async selectPriceHighLow() { return productAction.selectPriceHighLow() }
    async getFirstProductName() { return productAction.getFirstProductName() }
    async getFirstProductPrice() { return productAction.getFirstProductPrice() }
}

export default new HomeAction()