# Test Cases — Swag Labs (SauceDemo)

### TC-01: Successful login with valid credentials
* **Module:** Auth
* **Preconditions:** Login page is open (`https://www.saucedemo.com/`)
* **Steps:**
  1. Enter `standard_user` in Username field
  2. Enter `secret_sauce` in Password field
  3. Click `Login`
* **Expected Result:** Redirected to `/inventory.html`, `Products` heading is visible, Cart, Sort dropdown, page header, and Menu icons are visible
* **Status:** Pass

### TC-02: Failed login with invalid credentials
* **Module:** Auth
* **Preconditions:** Login page is open (`https://www.saucedemo.com/`)
* **Steps:**
  1. Enter `standard_user` in Username field
  2. Enter `secret_sauce_wrong` in Password field
  3. Click `Login`
* **Expected Result:** User stays on login page, access is denied, and error message `Epic sadface: Username and password do not match any user in this service` is displayed
* **Status:** Pass

### TC-03: Login attempt by locked out user
* **Module:** Auth
* **Preconditions:** Login page is open (`https://www.saucedemo.com/`)
* **Steps:**
  1. Enter `locked_out_user` in Username field
  2. Enter `secret_sauce` in Password field
  3. Click `Login`
* **Expected Result:** User stays on login page, access denied, error message `Epic sadface: Sorry, this user has been locked out.` is displayed
* **Status:** Pass

### TC-04: Login attempt by standard_user with empty password field
* **Module:** Auth
* **Preconditions:** Login page is open (`https://www.saucedemo.com/`)
* **Steps:**
  1. Enter `standard_user` in Username field
  2. Leave Password field empty
  3. Click `Login`
* **Expected Result:** User stays on login page, access denied, error message `Epic sadface: Password is required` is displayed
* **Status:** Pass

### TC-05: Direct access to `/inventory.html` without authentication
* **Module:** Auth / Access Control
* **Preconditions:** User is logged out
* **Steps:**
  1. Navigate directly to `https://www.saucedemo.com/inventory.html`
* **Expected Result:** User is redirected to login page with error message `You can only access '/inventory.html' when you are logged in.`
* **Status:** Pass

### TC-06: Product images display for `problem_user`
* **Module:** Catalog
* **Preconditions:** Logged in as `problem_user` (password `secret_sauce`)
* **Steps:**
  1. Open `/inventory.html`
  2. Inspect images across all 6 product cards
* **Expected Result:** Each product displays its own matching image correctly
* **Actual Result:** All product cards show the same (cute dog) placeholder image
* **Status:** Fail (Known Bug: duplicate product images displayed for `problem_user` see [BUG-01](./bug-reports.md#bug-01-all-product-cards-display-the-same-placeholder-image-for-problem_user))

### TC-07: Sort products by price (low to high)
* **Module:** Catalog
* **Preconditions:** Logged in as `standard_user` with `secret_sauce` password on `/inventory.html`
* **Steps:**
  1. Open the sort dropdown at the top right
  2. Select `Price (low to high)`
* **Expected Result:** Products are sorted in ascending price order from `$7.99` to `$49.99`
* **Status:** Pass

### TC-08: Sort products by price (high to low) as a problem_user
* **Module:** Catalog
* **Preconditions:** Logged in as `problem_user` with `secret_sauce` password on `/inventory.html`
* **Steps:**
  1. Open the sort dropdown at the top right
  2. Select `Price (high to low)`
* **Expected Result:** Products are sorted in descending price order from `$49.99` to `$7.99`
* **Actual Result:** Products are not sorted (remain in the same order), selecting any of the sorting options does not affect products' order
* **Status:** Fail (Known Bug: price sorting high-to-low does not work for `problem_user`, see [BUG-02](./bug-reports.md#bug-02-product-sorting-does-not-work-for-problem_user))

### TC-09: Complete E2E checkout flow
* **Module:** Cart & Checkout
* **Preconditions:** Logged in as `standard_user`, at least 1 item added to cart
* **Steps:**
  1. Open cart (top right) and click `Checkout`
  2. Fill in `First Name`("Alix"), `Last Name` ("test"), and `Zip/Postal Code` "1100", then click `Continue`
  3. Verify `Item total + Tax` equals `Total`, then click `Finish`
* **Expected Result:** Order is completed and `Thank you for your order!` is displayed
* **Status:** Pass

### TC-10: Add and remove multiple items in cart
* **Module:** Cart & Checkout
* **Preconditions:** Logged in as `standard_user`, with `secret_sauce` password on `/inventory.html`
* **Steps:**
  1. Click `Add to cart` on `Sauce Labs Backpack`
  2. Click `Add to cart` on `Sauce Labs Fleece Jacket`
  3. Click `Remove` on `Sauce Labs Backpack`
  4. Click `Remove` on `Sauce Labs Fleece Jacket`
* **Expected Result:** User stays on /inventory.html. Cart badge shows 1 after the first item is added, and 2 after the second. Badge decreases to 1 after removing one item, and disappears after the second removal when the cart is empty.
* **Status:** Pass