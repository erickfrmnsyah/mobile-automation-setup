import { expect } from '@wdio/globals'
import {testData} from '../test-data/testData'
import loginAction from '../actions/login.action'
import appHelper from '../../utils/appHelper'

describe('Login Feature', () => {
    before(async () =>{
        await appHelper.launch()
    })

    after(async () =>{
        await appHelper.close()
    })

    it('Launch app and verify login page', async () => {
        const isLoginPage = await loginAction.isOnLoginPage()
        await expect(isLoginPage).toBe(true)
    })

    it('Login Failed Using Incorrect Username', async () =>{
        await loginAction.login(testData.username.invalid, testData.password.valid)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('match')
    })

    it('Login Failed Using Incorrect Password', async () =>{
        await loginAction.login(testData.username.valid, testData.password.invalid)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('match')
    })

    it('Login Failed Using Locked Username', async () =>{
        await loginAction.login(testData.username.locked, testData.password.valid)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('locked')
    })

    it('Login Failed With Empty Username', async () =>{
        await loginAction.login('', testData.password.valid)
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('required')
    })

    it('Login Failed With Empty Password', async () =>{
        await loginAction.login(testData.username.valid, '')
        const isErrorMessageVisible = await loginAction.waitForErrorMessage()
        await expect(isErrorMessageVisible).toBe(true)
        await expect(await loginAction.getErrorMessageText()).toContain('required')
    })

    it('Login sucsessfully', async () =>{
        await loginAction.login(testData.username.valid, testData.password.valid)
        const isProductsVisible = await loginAction.waitForProducts()
        await expect(isProductsVisible).toBe(true)
    })
})