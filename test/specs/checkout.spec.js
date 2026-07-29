import { expect } from '@wdio/globals'
import testData from '../data/testData'
import loginAction from '../actions/login.action'
import productAction from '../actions/product.action'
import cartAction from '../actions/cart.action'
import checkoutAction from '../actions/checkout.action'
import appHelper from '../../utils/appHelper'

describe('Checkout Feature', () => {
    before(async () => {
        await appHelper.launch()
        await loginAction.login(testData.user.standard, testData.user.validPassword)
        await productAction.isOnHomePage()
        await productAction.addBackpackToCart()
        await productAction.clickCartIcon()
        await cartAction.clickCheckout()
    })

    after(async () => {
        await appHelper.close()
    })

    describe('Step 1 Information Validation (Negative)', () => {
        beforeEach(async () => {
            await checkoutAction.ensureOnStepOne()
        })

        it('[Negative] Checkout Empty First Name', async () => {
            await checkoutAction.fillInformation('', testData.checkoutInfo.valid.lastName, testData.checkoutInfo.valid.postalCode)
            await checkoutAction.clickContinue()
            const error = await checkoutAction.getErrorMessage()
            await expect(error.toLowerCase()).toContain('first name is required')
        })

        it('[Negative] Checkout Empty Last Name', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.valid.firstName, '', testData.checkoutInfo.valid.postalCode)
            await checkoutAction.clickContinue()
            const error = await checkoutAction.getErrorMessage()
            await expect(error.toLowerCase()).toContain('last name is required')
        })

        it('[Negative] Checkout Empty Postal Code', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.valid.firstName, testData.checkoutInfo.valid.lastName, '')
            await checkoutAction.clickContinue()
            const error = await checkoutAction.getErrorMessage()
            await expect(error.toLowerCase()).toContain('postal code is required')
        })

        it('[Negative] Checkout Invalid First Name Format Numeric Input', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.invalid.numericFirstName, testData.checkoutInfo.valid.lastName, testData.checkoutInfo.valid.postalCode)
            await checkoutAction.clickContinue()
        })

        it('[Negative] Checkout Invalid Last Name Format Symbol Input', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.valid.firstName, testData.checkoutInfo.invalid.symbolLastName, testData.checkoutInfo.valid.postalCode)
            await checkoutAction.clickContinue()
        })

        it('[Negative] Checkout Invalid Postal Code Format Non Numeric Input', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.valid.firstName, testData.checkoutInfo.valid.lastName, testData.checkoutInfo.invalid.textPostalCode)
            await checkoutAction.clickContinue()
        })

        it('[Negative] Checkout Short Postal Code Format Less Than 5 Digits', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.valid.firstName, testData.checkoutInfo.valid.lastName, testData.checkoutInfo.invalid.shortPostalCode)
            await checkoutAction.clickContinue()
        })
    })

    describe('Checkout Completion (Positive)', () => {
        beforeEach(async () => {
            await checkoutAction.ensureOnStepOne()
        })

        it('[Positive] Cancel Checkout Step One', async () => {
            await checkoutAction.clickCancelStepOne()
            const isCart = await cartAction.isOnCartPage()
            await expect(isCart).toBe(true)

            await cartAction.clickCheckout()
        })

        it('[Positive] Checkout Step One Success', async () => {
            await checkoutAction.fillInformation(testData.checkoutInfo.valid.firstName, testData.checkoutInfo.valid.lastName, testData.checkoutInfo.valid.postalCode)
            await checkoutAction.clickContinue()
            const isStepTwo = await checkoutAction.isStepTwoDisplayed()
            await expect(isStepTwo).toBe(true)
        })

        it('[Positive] Verify Calculation of Item Total Tax and Total Price', async () => {
            const itemTotalText = await checkoutAction.getItemTotalText()
            const taxText = await checkoutAction.getTaxText()
            const totalText = await checkoutAction.getTotalText()

            await expect(itemTotalText).toContain('Item total:')
            await expect(taxText).toContain('Tax:')
            await expect(totalText).toContain('Total:')
        })

        it('[Positive] Complete Order and Verify Thank You Header', async () => {
            await checkoutAction.clickFinish()
            const header = await checkoutAction.getCompleteHeader()
            await expect(header).toContain('THANK YOU')

            await checkoutAction.clickBackHome()
            const isHomePage = await productAction.isOnHomePage()
            await expect(isHomePage).toBe(true)
        })
    })
})
