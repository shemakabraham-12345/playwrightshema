class Login{
    constructor(page){
        this.page=page // toconsider the variables as global
        this.userName=page.locator("#user-name") //storing the locator of an element in a variable
        this.password=page.locator("#password")// declaration is not required in javascript
        this.login=page.locator("#login-button")
    }
    async goto(){
        await this.page.goto('https://www.saucedemo.com')
    }
    async validLogin(username,passw){
        await this.userName.fill(username) //css selector
        await this.password.fill(passw)
        await this.login.click()
    }
}
module.exports=Login