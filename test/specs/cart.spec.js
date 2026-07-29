import { expect } from '@wdio/globals'
import testData from '../data/testData'
import loginAction from '../actions/login.action'
import productAction from '../actions/product.action'
import cartAction from '../actions/cart.action'
import appHelper from '../../utils/appHelper'

describe('Cart Feature', () => {
    before(async () => {
        await appHelper.launch()
        await loginAction.login(testData.user.standard, testData.user.validPassword)
        await productAction.isOnHomePage()
    })

    after(async () => {
        await appHelper.close()
    })

    it('[Positive] Display Cart Page With Added Item', async () => {
        await productAction.addBackpackToCart()
        await productAction.getCartBadgeCount()
        await productAction.clickCartIcon()

        const isCartPage = await cartAction.isOnCartPage()
        await expect(isCartPage).toBe(true)

        const count = await cartAction.getCartItemsCount()
        await expect(count).toBeGreaterThanOrEqual(1)

        const itemName = await cartAction.getFirstItemName()
        await expect(itemName).toContain(testData.products.backpack)
    })

    it('[Positive] Add Multiple Items via Continue Shopping and Verify Cart Contents', async () => {
        await cartAction.clickContinueShopping()
        await productAction.isOnHomePage()

        await productAction.addBackpackToCart()
        await productAction.getCartBadgeCount()
        await productAction.clickCartIcon()

        const count = await cartAction.getCartItemsCount()
        await expect(count).toBeGreaterThanOrEqual(1)
    })

    it('[Positive] Remove Product Directly From Cart Page', async () => {
        await cartAction.removeItem()
        const count = await cartAction.getCartItemsCount()
        await expect(count).toBe(1)
    })

    it('[Positive] Navigate Back to Products via Continue Shopping Button', async () => {
        await cartAction.clickContinueShopping()
        const isHomePage = await productAction.isOnHomePage()
        await expect(isHomePage).toBe(true)
    })

    it('[Positive] Navigate to Checkout Step One via Checkout Button', async () => {
        await productAction.addBackpackToCart()
        await productAction.getCartBadgeCount()
        await productAction.clickCartIcon()
        await cartAction.clickCheckout()
    })
})
