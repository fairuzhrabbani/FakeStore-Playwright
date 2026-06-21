class LoginAPI {

    constructor(request){
        this.request = request;
        this.response = null;
        this.responseBody = null;
    }

    async login(username, password){

        this.response = await this.request.post(
            '/auth/login',
            {
                data:{
                    username,
                    password
                }
            }
        );

        this.responseBody = await this.response.json();

        return this.response;
    }
}

module.exports = LoginAPI;