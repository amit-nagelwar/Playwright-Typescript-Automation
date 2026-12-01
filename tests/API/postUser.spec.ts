import { test, expect } from "@playwright/test";

test('post users ',async({request})=>{
    const response=await request.post('https://gorest.in/public/v2/users',
        {
            headers:
            {
                  'Content-Type': 'application/json',
                  'Authorization': 'Bearer demo-token'
            },
            data:
            {
                name: 'Abhishek Sharma',
                gender: 'male',
                email: `aarav${Date.now()}@gmail.com`,
                status: 'inactive'
            }
        }  
        )
    expect(response.status()).toBe(201);
   

    const responseBody = await response.json();

    console.log(responseBody);

    expect(responseBody.name).toBe('Abhishek Sharma');
    expect(responseBody.gender).toBe('male');
    


})