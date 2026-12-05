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
                name: 'Gouri Nagelwar',
                gender: 'female',
                email: `go@gmail.com`,
                status: 'active'
            }
        }  
        )
    expect(response.status()).toBe(201);
   

    const responseBody = await response.json();

    console.log(responseBody);

    expect(responseBody.name).toBe('Gouri Nagelwar');
    expect(responseBody.gender).toBe('female');
    


})