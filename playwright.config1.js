//testDir is one of the property in the config file

const { on } = require("node:cluster")
const { trace } = require("node:console")
const { devices } = require("@playwright/test");

//const { use } = require("react");

//const config is an object
const config=({
  testDir:'./tests', //the folder where we are saving test cases
  retries: 1, //no of retries
  workers: 2 // how many browsers work at a time

  timeout: 40*1000, // each activity should be happened within 40 millisec
  expect:{ //assertions timeout
    timeout:40*100
  },
reporter:'html', //default reports
projects:[
  {
  name:'safari',
use:{
  browserName:'webkit',
  headless:true,//it will open the browser during executionobject
  screenshot:'on',//last screenshot will be available on the html report
  trace:'on'      
  },
},
{
name:'chrome',
use:{
  browserName:'chromium',
  headless:false,//it will open the browser during executionobject
  screenshot:'off',
  trace:'on',
 // viewport:{width:720,height:720}  
 //...devices['iPhone 11'],
 ignoreHttpsErrors:true,
 Permissions:['geolocation'],
video:'retain-on-failure'
  },
}
]
})
module.exports=config // to export the config file