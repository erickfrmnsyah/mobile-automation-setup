import { expect } from '@wdio/globals'
import {testData} from '../test-data/testData'
import loginAction from '../actions/login.action'
import homeAction from '../actions/home.action'
import appHelper from '../../utils/appHelper'

describe('Home Feature', () => {
    before(async () =>{
        await appHelper.launch()
        await loginAction.login(testData.username.valid, testData.password.valid)
        const isOnHomePage = await homeAction.isOnHomePage()
        await expect(isOnHomePage).toBe(true)
    })

    after(async () =>{
        await appHelper.close()
    })

    describe('Filter Product', () => {
        beforeEach(async() => {
            await homeAction.tapFilter()
        })
        
        it('Verify Card Filter', async () => {
            const isCardVisible = await homeAction.isCardVisible()
            await expect(isCardVisible).toBe(true)
            await homeAction.tapCancel()
            expect(await homeAction.isOnHomePage()).toBe(true)
        })

        it('Sort Name A-Z', async () => {
            await homeAction.selectNameAZ()

            const firstProduct = await homeAction.getFirstProductName()
            await expect(firstProduct).toBe('Sauce Labs Backpack')
        })

        it('Sort Name Z-A', async () => {
            await homeAction.selectNameZA()

            const firstProduct = await homeAction.getFirstProductName()
            await expect(firstProduct).toBe('Test.allTheThings() T-Shirt (Red)')
        })

        it('Sort Price Low to High', async () => {
            await homeAction.selectPriceLowHigh()

            const firstPrice = await homeAction.getFirstProductPrice()
            await expect(firstPrice).toBe('$7.99')
        })

        it('Sort Price High to Low', async () => {
            await homeAction.selectPriceHighLow()

            const firstPrice = await homeAction.getFirstProductPrice()
            await expect(firstPrice).toBe('$49.99')
        })
    })

    describe('Hamburger Menu', () => {
        it('Open Side Menu', async () => {
            const isOnHomePage = await homeAction.isOnHomePage()
            await expect(isOnHomePage).toBe(true)
            
            await homeAction.tapBurgerMenu()
            const isLogoutVisible = await homeAction.isLogoutVisible()
            await expect(isLogoutVisible).toBe(true)
        })

        it('Close Side Menu', async () => {
            await homeAction.tapCloseMenu()
            expect(await homeAction.isOnHomePage()).toBe(true)
        })

        it('Logout', async () => {
            await homeAction.tapBurgerMenu()
            await homeAction.tapLogout()
            const isLoginPage = await loginAction.isOnLoginPage()
            await expect(isLoginPage).toBe(true)
        })
    })
})