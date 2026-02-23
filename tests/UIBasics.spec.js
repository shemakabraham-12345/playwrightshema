const {test, expect}= require('@playwright/test')
test.describe.configure({mode:'parallel'}) // to run parallel all test cases in a file
//older method
/*test("first playwright test",async function(){
});*/

//new method
test("browser context playwright test",async({browser})=>{
 const context=await browser.newContext()  
 const page=await context.newPage()
 await page.goto("https:\\google.com")
 console.log(await page.title())
 const userName=page.locator("#user-name") //storing the locator of an element in a variable
 const password=page.locator("#password")
 const login=page.locator("#login-button")
 const cardTitles=page.locator(".inventory_item_name")//class name
 await page.goto('https://www.saucedemo.com')
 await userName.fill("standarduser") //css selector
 await password.fill("secret_sauce")
 await login.click()
 console.log(await page.locator("h3[data-test='error']").textContent())
 await expect(page.locator("h3[data-test='error']")).toContainText("Epic sadface") // assertion
 await userName.fill("")
 await userName.fill("standard_user")
 await login.click()
console.log(await cardTitles.first().textContent())
console.log(await cardTitles.nth(1).textContent())
const allTitles=await cardTitles.allTextContents()
console.log(allTitles)
await expect (cardTitles).toHaveCount(6)
 //await page.pause()
})

//page context

/*test("page context playwright",async({page})=>{
    await page.goto("https://google.com")
    console.log(await page.title())
//conditional checks : assertions: vimp
await expect(page).toHaveTitle("Google")
})*/

test("UI Controls",async({page})=>{

    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator("//a[normalize-space()='Input Form']").click()
    await page.locator("a[href='check-box-demo.php']").click()
    await page.locator("#gridCheck").check()
    await expect (page.locator("#gridCheck")).toBeChecked(); //double checking whether the check box is checked or not

    await page.locator("a[href='radio-button-demo.php']").click()
    await page.locator("#inlineRadio1").check()
    await expect(page.locator("#inlineRadio1")).toBeChecked()
    await page.locator("#inlineRadio24").check()
    expect(await page.locator("#inlineRadio24").isChecked()).toBeTruthy()
    await page.locator("a[href='select-input.php']").click()
    await page.locator("#single-input-field").selectOption("Red")
    await expect(page.locator("#single-input-field")).toHaveValue("Red")
await page.locator("a[href='form-submit.php']").click()
await page.locator("#validationCustom01").fill("Shema")
await page.locator("#validationCustom02").fill("Abraham")
await page.locator("#validationCustomUsername").fill("shemaabraham")
await page.locator("#validationCustom03").fill("Abudhabi")
await page.locator("#validationCustom04").fill("Electra street")
await page.locator("#validationCustom05").fill("978676")
await page.locator("#invalidCheck").check()
await page.locator("button[type='submit']").click()
await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!")
await page.locator("//a[normalize-space()='Simple Form Demo']").click()
await page.locator("#single-input-field").fill("Hello world!")
await page.locator("#button-one").click()
//await expect(page.locator("#message-one")).toHaveText("Your Message : Hello world!")
expect(await page.locator('#message-one').isVisible()).toBeTruthy()
//await page.pause()
})

test("child indow and new tab handling",async({browser})=>{

    const context= await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://google.com")

 const [childPage]=await Promise.all([ // promise.all : The code inside the promise() and the next line will execute in parallel. saucedemo.com and github.com opened in parallel but amazon.com opened only after the github page opened completely

        context.waitForEvent("page"),
        page.evaluate(()=>window.open("https://www.saucedemo.com")) //new tab opened
])
    const newTab = await context.newPage()
    await newTab.goto('https://github.com') //new tab opened in parallel to the saucedemo.com
    const newTab1 = await context.newPage()
    await newTab1.goto('https://www.amazon.ae/') //new tab will open only after the github opened completely
    //await page.pause()
})

test("special locators",async ({page})=>{
await page.goto("https://selenium.qabible.in/index.php");
//await page.locator("//a[normalize-space()='Input Form']").click();
await page.getByRole("Link",{name:"INPUT FORM"}).click();
//await page.locator("a[href='check-box-demo.php']").click();
await page.getByRole("link",{name:"Checkbox Demo"}).click();
await page.getByLabel("Click on this check box").check();
//await page.locator("a[href='radio-button-demo.php']").click();
await page.getByRole("link",{name:"Radio Buttons Demo"}).click();
await page.getByLabel("45 to 60").check();
//await page.locator("a[href='select-input.php']").click();
await page.getByRole("link",{name:"Select Input"}).click();// used for buttons and links
await page.getByLabel("Select Color").selectOption("Red"); //used for labels
//await page.locator("a[href='form-submit.php']").click();
await page.getByRole("link",{ name: 'Form Submit', exact: true}).click();// will pick the exact element
await page.getByPlaceholder("First name").fill("Priyanka"); //used for placeholders(label indise the textboxes)
await page.getByPlaceholder("Last name").fill("Sankar");
await page.getByPlaceholder("Username").fill("TestUser");
await page.getByPlaceholder("City").fill("Abudhabi");
await page.getByPlaceholder("State").fill("AUH");
await page.getByPlaceholder("Zip").fill("10235");
await page.getByLabel("Agree to terms and conditions").check();
await page.getByRole("button",{name:"Submit form"}).click(); //getByRole to click button
await page.getByRole("Link",{name:"Simple Form Demo"}).click();//to click hyperlink
await page.getByPlaceholder("Message").fill("Hello");
await page.getByRole("button",{name:"Show Message"}).click();
await expect(page.getByText("Your Message : Hello")).toHaveText("Your Message : Hello");//for assertion
//await page.pause();
})