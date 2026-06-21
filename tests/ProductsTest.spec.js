const { test, expect } = require('@playwright/test');
require('dotenv').config();

const ProductsAPI = require('../api/ProductsAPI');

test('Get All Products', async ({ request }) => {

    const productsAPI = new ProductsAPI(request);

    await productsAPI.getAllProducts();

    // Validation
    expect(productsAPI.response.status()).toBe(200); // HTTP Status code is 200
    expect(Array.isArray(productsAPI.responseBody)).toBe(true); // Check responseBody berisikan Array

    expect(productsAPI.responseBody[0]).toHaveProperty('id'); // toHaveProperty pengecheckan apakah ada nama key tersebut 
    expect(typeof productsAPI.responseBody[0].id).toBe('number'); // type of pengecheckan tipe data

    expect(productsAPI.responseBody[0]).toHaveProperty('title');
    expect(typeof productsAPI.responseBody[0].title).toBe('string');

    expect(productsAPI.responseBody[0]).toHaveProperty('price');
    expect(typeof productsAPI.responseBody[0].price).toBe('number');

    expect(productsAPI.responseBody[0]).toHaveProperty('description');
    expect(typeof productsAPI.responseBody[0].description).toBe('string');

    expect(productsAPI.responseBody[0]).toHaveProperty('category');
    expect(typeof productsAPI.responseBody[0].category).toBe('string');

    expect(productsAPI.responseBody[0]).toHaveProperty('image');
    expect(typeof productsAPI.responseBody[0].image).toBe('string');

    expect(productsAPI.responseBody[0]).toHaveProperty('rating');
    expect(typeof productsAPI.responseBody[0].rating).toBe('object');

    expect(productsAPI.responseBody[0].rating).toHaveProperty('rate');
    expect(typeof productsAPI.responseBody[0].rating.rate).toBe('number');

    expect(productsAPI.responseBody[0].rating).toHaveProperty('count');
    expect(typeof productsAPI.responseBody[0].rating.count).toBe('number');

    // console.log(productsAPI.responseBody);

});