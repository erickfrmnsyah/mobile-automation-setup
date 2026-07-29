class CartPage {
    get cartTitle() {
        return $('android=new UiSelector().text("YOUR CART")')
    }

    get cartItems() {
        return $$('//*[@content-desc="test-Item"]')
    }

    get firstCartItem() {
        return $('(//*[@content-desc="test-Item"])[1]')
    }

    get firstItemTitle() {
        return $('(//*[@content-desc="test-Description"]//android.widget.TextView)[1]')
    }

    get removeButton() {
        return $('android=new UiSelector().text("REMOVE")')
    }

    get continueShoppingButton() {
        return $('~test-CONTINUE SHOPPING')
    }

    get checkoutButton() {
        return $('~test-CHECKOUT')
    }

    get cartContainer() {
        return $('~test-Cart Container')
    }
}

export default new CartPage()
