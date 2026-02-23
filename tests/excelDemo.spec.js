const {test} = require("@playwright/test")



test("excel download",async({page})=>{

    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator("//a[normalize-space()='Table']").click()
    await page.locator("//a[normalize-space()='Table Data Download']").click()
       const downloadPromise = page.waitForEvent('download');
   //await page.locator("//span[normalize-space()='Excel']").click()
   await page.getByRole("button",{name:'Excel'}).click()
  //const download = await downloadPromise;
   // await download.saveAs(`./${download.suggestedFilename()}`);
  await page.waitForLoadState("networkidle")
  //await page.pause()
})