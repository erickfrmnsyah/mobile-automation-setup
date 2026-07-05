class homePage{
    get filterButton() {
        return $('android=new UiSelector().className("android.widget.ImageView").instance(5)')
    }

    get burgerMenuButton(){
        return $('android=new UiSelector().className("android.widget.ImageView").instance(1)')
    }

    get filterCard() {
        return $('android=new UiSelector().className("android.view.ViewGroup").instance(3)')
    }

    get CancelButton() {
        return $('android=new UiSelector().text("Cancel")')
    }

    get closeMenu() {
        return $('android=new UiSelector().description("test-Close")')
    }

    get logoutButton() {
        return $('android=new UiSelector().description("test-LOGOUT")')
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
        return $('(//android.widget.TextView[@content-desc="test-Item title"])[1]')
    }

    get firstProductPrice() {
    return $('(//android.widget.TextView[@content-desc="test-Price"])[1]')
}
}

export default new homePage()