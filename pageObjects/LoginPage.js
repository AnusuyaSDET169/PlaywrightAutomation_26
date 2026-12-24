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

        async verifyinvalidmessage()
        {
        const invalidmessage=await this.page.locator("#toast-container");
        await invalidmessage.waitFor({state:'visible',timeout:2000});
        const message=await this.page.locator("#toast-container").textContent();
        console.log(message);
        return message;
        }
}
module.exports = { LoginPage };