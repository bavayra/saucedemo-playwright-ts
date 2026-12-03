# Bug Reports – Swag Labs (SauceDemo)

### BUG-01: All product cards display the same placeholder image for `problem_user`
* **Severity:** Major
* **Priority:** High
* **Module:** Catalog
* **Environment:** Web (Desktop), `https://www.saucedemo.com/`
* **Related Test Case:** `TC-06`
* **Preconditions:** Logged in as `problem_user` (`secret_sauce`)
* **Steps to Reproduce:**
  1. Open `/inventory.html`
  2. Inspect product images across all 6 product cards
* **Expected Result:** Each product displays its own matching image
* **Actual Result:** All 6 product cards display the same placeholder image (`sl-404` dog image)
* **Attachment:** ![BUG-01 Screenshot](./screenshots/Bug01_problem_user_images.png)

### BUG-02: Product sorting does not work for `problem_user`
* **Severity:** Major
* **Priority:** Medium
* **Module:** Catalog
* **Environment:** Web (Desktop), `https://www.saucedemo.com/`
* **Related Test Case:** `TC-08`
* **Preconditions:** Logged in as `problem_user` (`secret_sauce`)
* **Steps to Reproduce:**
  1. Open `/inventory.html`
  2. Open the sort dropdown at the top right
  3. Select `Price (high to low)` (or any other sorting option)
* **Expected Result:** Products are sorted in descending price order from `$49.99` to `$7.99`
* **Actual Result:** Product order does not change and remains in the default order
* **Attachment:** ![BUG-02 Screenshot](./screenshots/Bug02_problem_user_sort.png)