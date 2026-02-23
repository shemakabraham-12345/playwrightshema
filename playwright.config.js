//testDir is one of the property in the config file

const { on } = require("node:cluster")

//const { use } = require("react");

//const config is an object
const config=({
  testDir:'./tests', //the folder where we are saving test cases
  timeout: 40*1000, // each activity should be happened within 40 millisec
  expect:{ //assertions timeout
    timeout:40*100
  },
reporter:'html', //default reports
use:{
  browserName:'chromium',
  headless:false,//it will open the browser during executionobject
  screenshot:'on'    //last screenshot will be available on the html report  
  }
})
module.exports=config // to export the config file