//Задание 1
const baseElement = {
    click() {
        console.log("Клик по элементу")
    }
}

const loginButton = {
    __proto__: baseElement,
    locator: "#login",
    text: "Войти"

}

loginButton.click();

//Задание 2

const testRunner = {
    testName: 'Login API Test',
    run() {
        setTimeout(() => {
            console.log(`Запускаю тест: ${this.testName}`);
        }, 1000);
    }
}
testRunner.run()

//Задание 3

const fwConfig = {
    _timeout: 5000,

    set timeout(value) {
        if (value < 0 || !Number(value)) {
            throw new Error('Некорректный таймаут')
            return;
        }
        this._timeout = value;
    },

    get timeout() {
        return this._timeout
    }

}

fwConfig.timeout = 10000;
console.log(fwConfig.timeout)

//Задание 4
class BasePage {
    constructor() {
        this.environment = 'QA'
    }

    open(url) {
        console.log(` Открываю страницу: ${url} на окружении ${this.environment}`)
    }
}

class LoginPage extends BasePage {

    #passwordInput = "#pass";

    constructor() {
        super();
        this.loginInput = "#user";
    }

    get passwordInput() {
        return this.#passwordInput;
    }

    fillFrom(user, password) {
        console.log(`Вводим логин ${user} в поле ${this.loginInput}`)
        console.log(`Вводим пароль ${password} в поле ${this.passwordInput}`)
    }
}

const page = new LoginPage();
page.open('https://test.com/login');
page.fillFrom('admin', '12345');
//console.log(page.#passwordInput);
