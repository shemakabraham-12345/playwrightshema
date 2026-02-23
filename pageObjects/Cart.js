class Cart{

    constructor(page){
        this.page=page
        this.cartItem=page.locator(".inventory_item_name")
        this.Checkout=page.locator('#checkout')
 
    }
    async getChecked(){
        this.cartItem.waitFor()
        const bool=await this.cartItem.isVisible()
        console.log(bool)
    }
    async onCheckedout(){
        await this.Checkout.click()
     }
}

module.exports=Cart