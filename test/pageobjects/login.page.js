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

    get errorMessage() {
        return $('//*[@content-desc="test-Error message"]//android.widget.TextView')
    }

    get productsTitle() {
        return $('android=new UiSelector().text("PRODUCTS")')
    }
}

export default new LoginPage()