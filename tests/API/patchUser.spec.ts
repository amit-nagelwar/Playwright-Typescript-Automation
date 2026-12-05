

import { test, expect } from '@playwright/test';

test('PATCH - Update user', async ({ request }) => {

    const response = await request.patch(
        'https://gorest.in/public/v2/users/1021',
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer demo-token'
            },
            data: {
                status: 'active',
                gender:'male'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

    expect(responseBody.status).toBe('active');

});