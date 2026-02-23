/*const {test}= require('@playwright/test') 

//This line imports the test function from Playwright’s testing library, so you can write automated tests.

// importing the test function from playwright's built-in test runner

/*'@playwright/test' : This is Playwright’s official test framework (test runner).
It provides:
test() – to define test cases
expect() – for assertions
Hooks like beforeEach, afterEach
Test fixtures like page, browser, context*/

/*require(...)

This is CommonJS syntax used in JavaScript (Node.js).
Used when your project is not using ES modules */

/*{ test }

This is destructuring.You are extracting only the test function from the module.
Destructuring is a JavaScript feature that allows you to extract specific values from an object
and assign them to variables in a single line.

You must import test to write Playwright tests.*/

/*
What test() does?
Defines a test case
Playwright automatically:
 --  Launches the browser
 --  Creates a new page
 --  Runs the test
 --  Closes the browser */

 /*Why const is used
const { test } = ...
Because:
--test never changes
--It’s a function reference
--Best practice in JavaScript*/

//test("browser context playwright test",async({browser})=>{ 
/*
test( : test is a function provided by Playwright. Used to define a test case
"browser context playwright test" : this is the test name
async : Marks the function as asynchronous. execute the project line by line if its marks as async
browser : A playwright fixture.Represents the browser instance
Fixtures are pre-defined objects that Playwright automatically provides to your tests.
{ browser } (curly braces): This is destructuring.Playwright passes an object
 with many fixtures.You are extracting only browser
 =>{ : Arrow function syntax.Starts the test body.All test steps go inside this block
*/

 //const context=await browser.newContext()  
//await pauses the execution of the current async function until a Promise is finished, 
// and then gives you the result.
//Wait here until the page finishes loading, then move to the next line.”
//await only works inside async functions
//Playwright must wait until navigation finishes. Without await, your test would continue too early.
 //const page=await context.newPage()
 //await page.goto("https:\\google.com")
 //console.log(await page.title())
//})//fixtures

//page context

//test("page context playwright",async({page})=>{
//    await page.goto("//https://google.com")
 //   console.log(await page.title())
//})

// command to run: npx playwright test --headed //--headed → browser window is visible 

// if we have different files then npx playwright test FILENAME.spec.js to run a test


/* new project installation: 
 - Ensure Node.js is installed
 - create folder in any Drive 
 - Terminal --> cmd 
 - npm init playwright
 - type "Y"
 - select javascript using arrow 
 - enter 
 - enter etc until the installation completed*/

//always try to get cssselector
// promise.all :Waiting for multiple things at once:  The code inside the promise() and the next line will execute in parallel. saucedemo.com and github.com opened in parallel but amazon.com opened only after the github page opened completely
 /*const [childPage]=await Promise.all([

        context.waitForEvent("page"),
        page.evaluate(()=>window.open("https://www.saucedemo.com")) //new tab opened
])
    const xx = await context.newPage()
    await xx.goto('https://github.com') //new tab opened
    const newTab1 = await context.newPage()
    await newTab1.goto('https://www.amazon.com')*/

//npx playwright codegen https://saucedemo.com   : codegen is a tool inside the playwright to generate the code automatically
//npx playwright test UIbasics.spec.js --debug : using to debug the execution line by line
//playwright inspector: windows opening during debug is called playwright inspector 