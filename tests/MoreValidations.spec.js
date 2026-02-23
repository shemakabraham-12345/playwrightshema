const {test, expect} = require("@playwright/test");
const { on } = require("node:cluster");

test("Popup validations", async ({page})=>{

await page.goto("https://www.saucedemo.com");
await expect(page.locator("h3[data-test='error']")).toBeHidden(); //asserting if error message is hidden
await page.locator("#login-button").click();
await expect(page.locator("h3[data-test='error']")).toBeVisible(); //asserting if error message is visible
await page.goto("https://selenium.qabible.in/index.php");
await page.locator('#alert-modal').click();
await page.locator("a[href='javascript-alert.php']").click();
await page.locator(".btn.btn-warning").click();
page.on("dialog",async dialog=>{
await page.waitForTimeout(3000);
await dialog.accept();
})
await page.locator(".btn.btn-warning").click();
page.on("dialog",async dialog=>{
await page.waitForTimeout(5000);
await dialog.dismiss();
})
await page.locator("#others").hover(); //mouse hover
await page.goto("https://demoqa.com");
await page.locator("//h5[normalize-space()='Alerts, Frame & Windows']").click()
await page.locator("//span[normalize-space()='Frames']").click()
const framePage = page.frameLocator("#frame1"); //storing frame1's locator in variable framePage
console.log(await framePage.locator('#sampleHeading').textContent()); //frame heading printing
//await page.pause();
})
//screenshots
test("screenshots",async({page})=>{

    await page.goto("https://www.saucedemo.com")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await page.locator("h3[data-test='error']").screenshot({path:'error.png'})
    await expect (page.locator("h3[data-test='error']")).toBeVisible()
    await page.screenshot({path:"error1.png"})
    //await page.pause()

    })

   test("Visual comparison",async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.locator("#login-button").click()
    expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')

        })

        