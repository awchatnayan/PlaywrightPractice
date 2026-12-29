// @ts-nocheck
import { test, expect } from '@playwright/test'
import { request } from 'node:http'

var userid;

test("get user", async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users?page=2');
    console.log(await response.json())
    await expect(response.status()).toBe(200);

})

test("create user", async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users',
        {
            data: {
                "name": "kamlesh",
                "job": "artist"
            },
            headers: {
                "Accept": "application/json"
            }
        }
    );
    var res = await response.json();
    console.log(res);
    await expect(response.status()).toBe(201);
    userid = res.id;

})

test("update user", async ({ request }) => {

    const response = await request.put('https://reqres.in/api/users/' + userid,
        {
            data: {
                "name": "kamlesh",
                "job": "engineer"
            },
            headers: {
                "Accept": "application/json"
            }
        }
    );

    console.log(await response.text());
    await expect(response.status()).toBe(200);

})

test("delete user", async ({ request }) => {

    const response = await request.delete('https://reqres.in/api/users/' + userid);
    await expect(response.status()).toBe(204);
})