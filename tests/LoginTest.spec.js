const { test, expect } = require('@playwright/test');
require('dotenv').config();

const LoginAPI = require('../api/LoginAPI');

test.describe('AUTH API', () => {

    test.describe('POSITIVE', () => {
        test('Login with valid credential', async ({ request }) => {

            const loginAPI = new LoginAPI(request);

            await loginAPI.login(
                'mor_2314',
                '83r5^_'
            );

            // Validation
            expect(loginAPI.response.status()).toBe(201);
            expect(loginAPI.responseBody.token).toBeTruthy();

            console.log(loginAPI.responseBody);
        });
    });

    test.describe('NEGATIVE', () => {
        test('Login with invalid credential', async ({ request }) => {

            const loginAPI = new LoginAPI(request);

            await loginAPI.login(
                'jajang',
                'passs123'
            );

            // Validation
            expect(loginAPI.response.status()).toBe(401);
        });

    });
});

