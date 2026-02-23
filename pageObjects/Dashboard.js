class Dashboard{
    constructor(page){
        this.page=page;
        this.cardTitles=page.locator(".inventory_item_name")
        this.product=page.locator('.inventory_item')
        this.cart =page.locator('.shopping_cart_link')
        this.checkout =page.locator('#checkout')
    }
    async selectProduct(productName){
 await this.page.waitForLoadState('networkidle')//to make the site slow
 await this.cardTitles.first().waitFor()//to make the site slow
 const titles=await this.cardTitles.allTextContents()// await should be written before any function
 console.log(titles)
 //const productName="Sauce Labs Backpack"
 const count=await this.cardTitles.count()
 console.log(count)
 for(let i=0;i<count;i++){
    if(await this.cardTitles.nth(i).textContent()===productName){
        await this.product.nth(i).locator("text=Add to cart").click()
        break // come out of the for loop if condition satisfied
    }
    }
}
async moveToCart(){
    await this.cart.click()
}
}
module.exports=Dashboard