const {test,expect}= require('@playwright/test');

test("My Practice test case", async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto ("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("anshikaw@yahoo.com");
    const password = page.locator("#userPassword");
   await expect(password).toBeVisible();
   await password.fill("Learning@830$3mK3")
   await page.locator("#login").click();
   await expect(page).toHaveTitle ("let's Shop");

//console.log(password);
//await page.pause();

});





