const {test} = require("@playwright/test")
const { expect } = require("../playwright.config")

test("Client app login",async({page})=>{

 const userName=page.locator("#user-name") //storing the locator of an element in a variable
 const password=page.locator("#password")
 const login=page.locator("#login-button")
 const cardTitles=page.locator(".inventory_item_name")//class name
 await page.goto('https://www.saucedemo.com')
 await userName.fill("standard_user") //css selector
 await password.fill("secret_sauce")
 await login.click()
 await page.waitForLoadState('networkidle')//to make the site slow
 await cardTitles.first().waitFor()//to make the site slow
 const titles=await cardTitles.allTextContents()// await should be written before any function
 console.log(titles)
 const productName="Sauce Labs Backpack"
 const count=await cardTitles.count()
 console.log(count)
 const product=page.locator('.inventory_item')
 for(let i=0;i<count;i++){
    if(await cardTitles.nth(i).textContent()===productName){
        await product.nth(i).locator("text=Add to cart").click()
        break // come out of the for loop if condition satisfied
    }
 }
 await page.locator('.shopping_cart_link').click()
 await page.locator(".inventory_item_name").waitFor() // to slow down the site
 
 await page.locator('#checkout').click()

 await page.locator('#first-name').fill("Shema")
 await page.locator('#last-name').fill("Abraham")
 await page.locator('#postal-code').fill("12345")
 await page.locator('#continue').click()
 
await page.locator('.summary_info').waitFor()
const itemTotal=await page.locator('.summary_subtotal_label').textContent()
console.log(itemTotal)
test.expect(itemTotal).toContain("Item total: $29.99")
 await page.locator('#finish').click()
 test.expect(page.locator('.complete-header')).toHaveText("Thank you for your order!")
 //await page.pause()
})

