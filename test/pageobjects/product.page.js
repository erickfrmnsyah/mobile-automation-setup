class ProductPage {
    get filterButton() {
        return $('~test-Modal Selector Button')
    }

    get burgerMenuButton() {
        return $('~test-Menu')
    }

    get filterCard() {
        return $('android=new UiSelector().className("android.widget.ScrollView")')
    }

    get cancelButton() {
        return $('android=new UiSelector().text("Cancel")')
    }

    get closeMenu() {
        return $('~test-Close')
    }

    get logoutButton() {
        return $('~test-LOGOUT')
    }

    get sortNameAZ() {
        return $('android=new UiSelector().text("Name (A to Z)")')
    }

    get sortNameZA() {
        return $('android=new UiSelector().text("Name (Z to A)")')
    }

    get sortPriceLowHigh() {
        return $('android=new UiSelector().text("Price (low to high)")')
    }

    get sortPriceHighLow() {
        return $('android=new UiSelector().text("Price (high to low)")')
    }

    get firstProductName() {
        return $('(//*[@content-desc="test-Item title"])[1]')
    }

    get firstProductPrice() {
        return $('(//*[@content-desc="test-Price"])[1]')
    }

    get cartIcon() {
        return $('~test-Cart')
    }

    get cartBadge() {
        return $('//*[@content-desc="test-Cart"]//android.widget.TextView')
    }

    get firstAddToCartButton() {
        return $('(//*[@content-desc="test-ADD TO CART"])[1]')
    }

    get firstRemoveButton() {
        return $('(//*[@content-desc="test-REMOVE"])[1]')
    }

    get productsTitle() {
        return $('android=new UiSelector().text("PRODUCTS")')
    }

    get productDetailTitle() {
        return $('android=new UiSelector().text("BACK TO PRODUCTS")')
    }

    get backToProductsButton() {
        return $('~test-BACK TO PRODUCTS')
    }
}

export default new ProductPage()
