const {test, expect} = require("@playwright/test");

test("@api get request-fetch users",async({request})=>{ // request is a parameter

    const response=await request.get('https://jsonplaceholder.typicode.com/users')
    expect(response.ok()).toBeTruthy() //response is coming or not
    const body= await response.json()
    expect(body.length).toBeGreaterThan(0) //response contains data is available or not
    console.log(body)
    console.log(body[0].name)
    })

    test("@api post request - create user",async({request})=>{ //api is called annottations

        const response=await request.post('https://jsonplaceholder.typicode.com/users',{data: {name:'John',username:'John123',email:'john@gmail.com'}})
        expect(response.status()).toBe(201)
        const responseBody=await response.json()
        expect(responseBody.name).toBe('John')
    })
