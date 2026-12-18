
const { test, expect, request } = require('@playwright/test');

const loginPayload = {
    userEmail: "anshikaw@yahoo.com",
    userPassword: "Learning@830$3mK3"
};

let token;

test('API TEST CASES', async () => {

    const apiContext = await request.newContext();

    const response = await apiContext.post(
        'https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload
        }
    );

    expect(response.ok()).toBeTruthy();

    const responseJson = await response.json();

    token = responseJson.token;

    console.log("Token:", token);

    await apiContext.dispose();

});


test('Login', async ({ page }) => {

    await page.addInitScript((value) => {

        window.localStorage.setItem("token", value);

    }, token);

    await page.goto("https://rahulshettyacademy.com/client");
    page.pause();

});
