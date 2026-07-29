import { expect } from '@wdio/globals'
import testData from '../data/testData'
import loginAction from '../actions/login.action'
import productAction from '../actions/product.action'
import appHelper from '../../utils/appHelper'

describe('Products Feature', () => {
    before(async () => {
        await appHelper.launch()
        await loginAction.login(testData.user.standard, testData.user.validPassword)
        const isOnHomePage = await productAction.isOnHomePage()
        await expect(isOnHomePage).toBe(true)
    })

    after(async () => {
        await appHelper.close()
    })

    it('[Positive] Display Products Page', async () => {
        const isOnHomePage = await productAction.isOnHomePage()
        await expect(isOnHomePage).toBe(true)
    })

    it('[Positive] Navigate to Product Detail Page', async () => {
        await productAction.clickFirstProduct()
        const isDetailDisplayed = await productAction.isProductDetailDisplayed()
        await expect(isDetailDisplayed).toBe(true)
        await productAction.clickBackToProducts()
    })

    describe('Filter Products', () => {
        it('[Positive] Filter Products By Name A to Z', async () => {
            await productAction.tapFilter()
            await productAction.selectNameAZ()
            const firstProduct = await productAction.getFirstProductName()
            await expect(firstProduct).toBe('Sauce Labs Backpack')
        })

        it('[Positive] Filter Products By Name Z to A', async () => {
            await productAction.tapFilter()
            await productAction.selectNameZA()
            const firstProduct = await productAction.getFirstProductName()
            await expect(firstProduct).toBe('Test.allTheThings() T-Shirt (Red)')
        })

        it('[Positive] Filter Products By Price Low to High', async () => {
            await productAction.tapFilter()
            await productAction.selectPriceLowHigh()
            const firstPrice = await productAction.getFirstProductPrice()
            await expect(firstPrice).toBe('$7.99')
        })

        it('[Positive] Filter Products By Price High to Low', async () => {
            await productAction.tapFilter()
            await productAction.selectPriceHighLow()
            const firstPrice = await productAction.getFirstProductPrice()
            await expect(firstPrice).toBe('$49.99')
        })
    })

    describe('Cart Interaction from Product Page', () => {
        it('[Positive] Add Single Product to Cart and Verify Badge Count', async () => {
            await productAction.addBackpackToCart()
            const count = await productAction.getCartBadgeCount()
            await expect(count).toBe('1')
        })

        it('[Positive] Add Multiple Products to Cart and Verify Badge Count', async () => {
            await productAction.addSecondProductToCart()
            const count = await productAction.getCartBadgeCount()
            await expect(count).toBe('2')
        })

        it('[Positive] Remove Product From Cart and Verify Badge Count Decreases', async () => {
            await productAction.removeBackpackFromCart()
            const count = await productAction.getCartBadgeCount()
            await expect(count).toBe('1')

            await productAction.removeBackpackFromCart()
            const isBadgeDisplayed = await productAction.isCartBadgeDisplayed()
            await expect(isBadgeDisplayed).toBe(false)
        })
    })

    describe('Burger Menu', () => {
        it('[Positive] Open Burger Menu', async () => {
            await productAction.tapBurgerMenu()
            const isLogoutVisible = await productAction.isLogoutVisible()
            await expect(isLogoutVisible).toBe(true)
        })

        it('[Positive] Close Burger Menu', async () => {
            await productAction.tapCloseMenu()
            const isOnHomePage = await productAction.isOnHomePage()
            await expect(isOnHomePage).toBe(true)
        })

        it('[Positive] Logout User via Burger Menu', async () => {
            await productAction.tapBurgerMenu()
            await productAction.tapLogout()
            const isLoginPage = await loginAction.isOnLoginPage()
            await expect(isLoginPage).toBe(true)
        })
    })
})
