class LoginPage {
    get usernameInput() {
        return $('~test-Username')
    }

    get passwordInput() {
        return $('~test-Password')
    }

    get loginButton() {
        return $('android=new UiSelector().text("LOGIN")')
    }

    get productsTitle() {
        return $('android=new UiSelector().text("PRODUCTS")')
    }
}

export default new LoginPage()