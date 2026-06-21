# API Automation Testing with Playwright - FakeStore API

## 📌 Overview

This project used to automate API testing using Playwright against the FakeStore API.

APIs used:

- [FakeStoreAPI](https://fakestoreapi.com)


---

## 🚀 Tech Stack

- **Language**: JavaScript (ES6+)
- **Test Framework**: [Playwright Test](https://playwright.dev/test)
- **Node.js**
- **Ajv (JSON Schema Validation)**
- **HTML Report (Playwright Built-in)**

---

---

## 🚀 Scope of Test

- **Auth**
- **Products**
- **Carts**
- **Users**

---


## 🛠 Setup Instructions (Prerequisites)
### 1. NodeJS and NPM has been installed
check version (command prompt)
```bash
node -v
npm -v
```

### 2. Clone the Repo

```bash
git clone https://github.com/fairuzhrabbani/FakeStore-Playwright.git
```

### 3. Install Dependencies
After cloning, install all dependencies:
```bash
npm install
npm install dotenv
```

### 4. Install Playwright
```bash
npm init playwright@latest
```

### 5. Setup Environment Variable
Create an .env file in the project root:
Contents of the .env file:

```bash
BASE_URL=https://fakestoreapi.com
```

### 6. Run Test
Run all tests
```bash
npx playwright test
```
Run specific tests
```bash
npx playwright test ProductsTest.spec.js --reporter=html
```
UI Mode
```bash
npx playwright test --ui
```
HTML Report
```bash
npx playwright show-report
```



## Authors

- [@Fairuz Hanif Rabbani](https://www.github.com/fairuzhrabbani)

