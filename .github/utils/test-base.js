const base=require('@playwright/test')
//base class is the parent class to tset class and its been extended to create custom test which is the customized form of the test class
exports.customtest=base.test.extend(
{
    testDataForOrder :{
       username:"standard_user",
       pass:"secret_sauce",
       productName:"Sauce Labs Backpack"
    }
}
)