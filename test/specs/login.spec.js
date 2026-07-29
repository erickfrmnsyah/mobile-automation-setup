import { expect } from '@wdio/globals'
import testData from '../data/testData'
import loginAction from '../actions/login.action'
import appHelper from '../../utils/appHelper'

describe('Login Feature', () => {
    before(async () => {
        await appHelper.launch()
    })

    after(async () => {
        await appHelper.close()
    })

    it('[Positive] Launch app and verify login page', async () => {
        const isLoginPage = await loginAction.isOnLoginPage()
        await expect(isLoginPage).toBe(true)
    })

    it('[Negative] Login Using Unregistered User', async () => {
        await loginAction.login(testData.user.invalidUsername, testData.user.validPassword)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('match')
    })

    it('[Negative] Login Using Invalid Password', async () => {
        await loginAction.login(testData.user.standard, testData.user.invalidPassword)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('match')
    })

    it('[Negative] Login Using Locked User', async () => {
        await loginAction.login(testData.user.lockedUser, testData.user.validPassword)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('locked')
    })

    it('[Negative] Login Failed With Empty Username', async () => {
        await loginAction.login('', testData.user.validPassword)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('required')
    })

    it('[Negative] Login Failed With Empty Password', async () => {
        await loginAction.login(testData.user.standard, '')
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('required')
    })

    it('[Positive] Login Success', async () => {
        await loginAction.login(testData.user.standard, testData.user.validPassword)
        const isProductsVisible = await loginAction.waitForProducts()
        await expect(isProductsVisible).toBe(true)
    })
})