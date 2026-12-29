import {test ,expect } from "@playwright/test"

test('deleting user',async ({request})=>{
    const responseBody=await request.delete('https://gorest.in/public/v2/users/1003',
    {
        headers:
        {
             
             Authorization: 'Bearer demo-token'

        }
    })

    expect (responseBody.status()).toBe(204);

})