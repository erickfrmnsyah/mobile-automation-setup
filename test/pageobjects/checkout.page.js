class CheckoutPage {
    get firstNameInput() {
        return $('~test-First Name')
    }

    get lastNameInput() {
        return $('~test-Last Name')
    }

    get postalCodeInput() {
        return $('~test-Zip/Postal Code')
    }

    get continueButton() {
        return $('~test-CONTINUE')
    }

    get cancelStepOneButton() {
        return $('~test-CANCEL')
    }

    get errorMessage() {
        return $('//*[@content-desc="test-Error message"]//android.widget.TextView')
    }

    get stepTwoTitle() {
        return $('android=new UiSelector().textContains("OVERVIEW")')
    }

    get itemTotal() {
        return $('android=new UiSelector().textContains("Item total:")')
    }

    get tax() {
        return $('android=new UiSelector().textContains("Tax:")')
    }

    get total() {
        return $('android=new UiSelector().textContains("Total:")')
    }

    get finishButton() {
        return $('~test-FINISH')
    }

    get completeHeader() {
        return $('android=new UiSelector().textContains("THANK YOU")')
    }

    get backHomeButton() {
        return $('~test-BACK HOME')
    }
}

export default new CheckoutPage()
