const { test, expect } = require('@playwright/test');

const Ajv = require('ajv');

const ProductsAPI = require('../api/ProductsAPI');
const productSchema = require('../schemas/product.schema');

test('Get Products', async ({ request }) => {

    const productsAPI = new ProductsAPI(request);

    await productsAPI.getAllProducts();

    // Validation Menggunakan JSON Schema Validation Ajv
    expect(productsAPI.response.status()).toBe(200);

    const ajv = new Ajv();
    const validate = ajv.compile(productSchema);
    const valid = validate(productsAPI.responseBody);
    expect(valid, JSON.stringify(validate.errors, null, 2)).toBeTruthy();

    if (valid) {
        console.log("Data is valid!");
    } else {
        console.log("Validation errors:", validate.errors);
    }

    // console.log(productsAPI.responseBody);
});