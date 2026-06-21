class ProductsAPI {

    constructor(request) {
        this.request = request;
        this.response = null;
        this.responseBody = null;
    }

    async getAllProducts() {
        this.response = await this.request.get('/products')

        this.responseBody = await this.response.json();

        return this.response;
    }

    async addNewProduct() {
        this.response = await this.request.post('/products',
            {
                data: {
                    title,
                    price
                }

            });

        this.responseBody = await this.response.json();

        return this.response;
    }

}


module.exports = ProductsAPI;