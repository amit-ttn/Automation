# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientAppObjectImplementation.spec.js >> @Web Client App Login for Adidas Orignals
- Location: tests\clientAppObjectImplementation.spec.js:12:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.card-body b').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic: Ecom
      - generic [ref=e9]:
        - link " dummywebsite@rahulshettyacademy.com" [ref=e11] [cursor=pointer]:
          - /url: emailto:dummywebsite@rahulshettyacademy.com
          - generic [ref=e12]: 
          - text: dummywebsite@rahulshettyacademy.com
        - generic [ref=e13]:
          - link "" [ref=e14] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e16] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e18] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e22]:
    - generic [ref=e23]:
      - heading "We Make Your Shopping Simple" [level=3]
      - heading [level=1] [ref=e24]:
        - text: Practice Website for
        - emphasis [ref=e25]: Rahul Shetty Academy
        - text: Students
      - link "Register" [ref=e26] [cursor=pointer]:
        - /url: "#/auth/register"
    - generic [ref=e28]:
      - paragraph [ref=e29]:
        - generic [ref=e30]: Register to sign in with your personal account
      - generic [ref=e31]:
        - heading "Log in" [level=1] [ref=e32]
        - generic [ref=e33]:
          - generic [ref=e34]:
            - generic [ref=e35]: Email
            - textbox "email@example.com" [ref=e36]: rahulshetty@gmail.com
          - generic [ref=e37]:
            - generic [ref=e38]: Password
            - textbox "enter your passsword" [ref=e39]: Iamking@00
          - button "Login" [active] [ref=e40] [cursor=pointer]
        - link "Forgot password?" [ref=e41] [cursor=pointer]:
          - /url: "#/auth/password-new"
        - paragraph [ref=e42] [cursor=pointer]: Don't have an account? Register here
  - generic [ref=e43]:
    - heading "Why People Choose Us?" [level=1] [ref=e46]
    - generic [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e49]: 
        - generic [ref=e51]:
          - heading "3546540" [level=1]
          - paragraph [ref=e52]: Successfull Orders
      - generic [ref=e53]:
        - generic [ref=e54]: 
        - generic [ref=e56]:
          - heading "37653" [level=1]
          - paragraph [ref=e57]: Customers
      - generic [ref=e58]:
        - generic [ref=e59]: 
        - generic [ref=e61]:
          - heading "3243" [level=1]
          - paragraph [ref=e62]: Sellers
    - generic [ref=e63]:
      - generic [ref=e64]:
        - generic [ref=e65]: 
        - generic [ref=e67]:
          - heading "4500+" [level=1]
          - paragraph [ref=e68]: Daily Orders
      - generic [ref=e69]:
        - generic [ref=e70]: 
        - generic [ref=e72]:
          - heading "500+" [level=1]
          - paragraph [ref=e73]: Daily New Customer Joining
```

# Test source

```ts
  1  | const {expect} = require("@playwright/test");
  2  | 
  3  | class DashboardPage{
  4  |     constructor(page){
  5  | 
  6  |         this.page = page;
  7  |         this.products = page.locator(".card-body");
  8  |         this.productText = page.locator(".card-body b");
  9  |         this.cart= page.locator("[routerlink*='cart']")
  10 |     }
  11 | 
  12 |     async searchProductAddToCart(productName){
  13 | 
  14 | 
> 15 |         await this.page.locator(".card-body b").first().waitFor();
     |                                                         ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  16 |         const titles = await this.productText.allTextContents();
  17 |         console.log(titles);
  18 | 
  19 | 
  20 |         // await page.pause()
  21 |         // Zara Coar 3
  22 |         const count = await this.products.count();
  23 | 
  24 |         for (let i = 0; i < count; i++) {
  25 |             if (await this.products.nth(i).locator("b").textContent() == productName) {
  26 |                 //add to cart
  27 | 
  28 |                 await this.products.nth(i).locator("text= Add To Cart").click();
  29 |                 break;
  30 |             }
  31 | 
  32 | 
  33 |         }
  34 |     }
  35 |     async navigateToCart()
  36 |     {
  37 |         await this.cart.click();
  38 |     }
  39 | 
  40 | }
  41 | 
  42 | module.exports = {DashboardPage};
```