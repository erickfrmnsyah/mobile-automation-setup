export const testData = {
    user: {
        standard: "standard_user",
        performanceGlitch: "performance_glitch_user",
        validPassword: "secret_sauce",
        invalidUsername: "invalid_user",
        invalidPassword: "invalid_pass",
        lockedUser: "locked_out_user"
    },
    checkoutInfo: {
        valid: {
            firstName: "John",
            lastName: "Doe",
            postalCode: "12345"
        },
        invalid: {
            numericFirstName: "John123",
            symbolLastName: "Doe@#$",
            textPostalCode: "abcde",
            shortPostalCode: "12"
        }
    },
    products: {
        backpack: "Sauce Labs Backpack",
        bikeLight: "Sauce Labs Bike Light",
        boltTshirt: "Sauce Labs Bolt T-Shirt",
        fleeceJacket: "Sauce Labs Fleece Jacket",
        onesie: "Sauce Labs Onesie",
        redTshirt: "Test.allTheThings() T-Shirt (Red)"
    }
};

export default testData;
