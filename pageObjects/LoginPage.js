class LoginPage {

        constructor(page) {
                this.page = page;
                this.username = this.page.locator("[id='userEmail']");
                this.password = this.page.locator("#userPassword");
                this.loginButton = this.page.locator("#login");
        }


        async goto() {
                await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        }
        async validlogin(username, password) {
                await this.username.fill(username);
                await this.password.fill(password);
                await this.loginButton.click();
        }


        async pageloading() {
                await this.page.waitForLoadState('networkidle');
        }


}
module.exports = { LoginPage };