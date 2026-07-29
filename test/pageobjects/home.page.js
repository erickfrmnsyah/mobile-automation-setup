import productPage from './product.page';

class HomePage {
    get filterButton() { return productPage.filterButton }
    get burgerMenuButton() { return productPage.burgerMenuButton }
    get filterCard() { return productPage.filterCard }
    get CancelButton() { return productPage.cancelButton }
    get closeMenu() { return productPage.closeMenu }
    get logoutButton() { return productPage.logoutButton }
    get sortNameAZ() { return productPage.sortNameAZ }
    get sortNameZA() { return productPage.sortNameZA }
    get sortPriceLowHigh() { return productPage.sortPriceLowHigh }
    get sortPriceHighLow() { return productPage.sortPriceHighLow }
    get firstProductName() { return productPage.firstProductName }
    get firstProductPrice() { return productPage.firstProductPrice }
}

export default new HomePage()