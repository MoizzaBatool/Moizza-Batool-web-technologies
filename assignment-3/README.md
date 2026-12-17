# Assignment 3 – Dynamic E-commerce Site (JavaScript)

**Name:** Moizza Batool Khan  
**Reg. No.:** FA24-BCS-056  
**Course:** CSC336 Web Technologies

## Reference Site

- **Name:** Amazon
- **URL:** https://www.amazon.com

The same reference site and design as Assignment 2. This assignment turns the static pages into a working front end using plain JavaScript (no frameworks, no back end). **No HTML is written inside JavaScript files.** The shared header and footer are separate HTML files in `partials/`, and the repeated layouts (product card, product detail, cart row) are `<template>` tags inside the HTML pages.

## Pages

### 1. `index.html` – Homepage

- Shared header (logo, search bar, cart icon with live item count) and navigation bar, loaded from `partials/header.html`.
- Hero message banner.
- Product grid of 8 cards, **loaded from `products.json` with the Fetch API**. Each card is made by copying the `<template id="product-card-template">` in the page and filling in the product's values.
- Each card has an image, name and price linking to the product page, plus an **Add to Cart** button.
- Shared footer with multiple columns of links, loaded from `partials/footer.html`.

### 2. `product.html` – Product Detail Page

- Reads the product `id` from the URL (`product.html?id=...`) using `URLSearchParams`.
- Fetches `products.json`, finds the matching product and fills in the `<template id="product-detail-template">` with the image, name, price and description.
- Quantity selector (1–5) and an **Add to Cart** button.
- Shows "Product not found" if the id does not exist.

### 3. `cart.html` – Cart and Checkout

- Lists the items in the cart with image, name, price, a quantity input and a **Remove** button. Each row is copied from `<template id="cart-item-template">`, and an empty cart uses `<template id="cart-empty-template">`.
- The total is recalculated whenever the cart changes.
- Checkout form (name, email, phone, address) validated with regular expressions.
- On a valid order the cart is cleared and "Order placed!" is shown. The order is not sent anywhere because there is no server in this assignment.

## JavaScript Features

### Files in `js/`

| File          | Used by        | Purpose                                                                                                                                  |
| ------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `common.js`   | All pages      | Fetches the shared header and footer from `partials/`, and holds the cart functions (`getCart`, `saveCart`, `addToCart`, `updateCount`). |
| `products.js` | `index.html`   | Fetches the products and builds the grid from the card template.                                                                         |
| `product.js`  | `product.html` | Fetches one product and fills in the detail template.                                                                                    |
| `cart.js`     | `cart.html`    | Builds the cart rows from the template, handles quantity, remove and checkout validation.                                                |

### Files in `partials/`

| File          | Purpose                                                  |
| ------------- | -------------------------------------------------------- |
| `header.html` | Top bar (logo, search, cart) and menu bar, written once. |
| `footer.html` | Footer links, logo and legal text, written once.         |

### DOM Manipulation and Events

- **No HTML inside JavaScript.** `common.js` fetches `partials/header.html` and `partials/footer.html` and puts them in place of `<div id="header">` and `<div id="footer">`. For cards and rows, JavaScript copies a `<template>` with `cloneNode(true)`, fills in the values with `querySelector`, `textContent` and `dataset`, and adds the result with `replaceChildren`.
- Because values are inserted with `textContent`, text from `products.json` is never treated as HTML.
- **Event delegation:** one click listener on the product grid handles every Add to Cart button, and one listener on the cart list handles all quantity and remove actions.
- `preventDefault()` stops the checkout form from reloading the page.

### map, filter and reduce

- `map` creates one card or cart row per item from its template, and updates a quantity in the cart.
- `filter` removes an item from the cart.
- `reduce` calculates the cart total and the item count shown on the cart icon.
- `find` looks up a product or cart item by id.

### Regular Expression Validation

| Field   | Rule                                           |
| ------- | ---------------------------------------------- |
| Name    | Letters and spaces only, at least 3 characters |
| Email   | Basic `name@domain.ext` format                 |
| Phone   | 11 digits starting with `03`                   |
| Address | At least 10 characters                         |

The first invalid field stops the submit and its error message is shown under the form.

### Fetch API

- `fetch('products.json')` with `async`/`await` loads the product data.
- `fetch('partials/header.html')` and `fetch('partials/footer.html')` load the shared layout, using `Promise.all` so both load together. `updateCount()` runs only after the header exists.
- Errors are handled with `try`/`catch`. A message is shown if the products cannot be loaded, and an error is logged if a partial cannot be loaded.

### Cart Storage

The cart is saved in the browser's `localStorage` under the key `cart`, so it is kept when moving between pages or refreshing. Each item stores its id, name, price, image and quantity.

## Technologies Used

- **HTML5** (including `<template>`), **CSS3** (Flexbox, media queries) and **Bootstrap 5.3.3** (stored locally in `css/`) for the layout, as in Assignment 2.
- **JavaScript (ES6+)**: DOM, events, array methods, regular expressions, Fetch API and `localStorage`.

## Project Structure

```text
assignment-3/
│
├── index.html
├── product.html
├── cart.html
├── products.json
├── README.md
│
├── css/
│   ├── bootstrap.min.css
│   └── style.css
│
├── partials/
│   ├── header.html
│   └── footer.html
│
├── js/
│   ├── common.js
│   ├── products.js
│   ├── product.js
│   └── cart.js
│
└── images/
    ├── amazon_logo.png
    ├── hero_image.jpg
    └── products/
        └── box1_image.jpg ... box8_image.jpg
```

## How to Run

1. Open the `assignment-3` folder in VS Code.
2. Start it with the **Live Server** extension (right-click `index.html` → _Open with Live Server_).
3. Add products to the cart, open the cart page and try the checkout form with valid and invalid values.

**Note:** Do not double-click the HTML files. The Fetch API cannot read `products.json` or the `partials/` files from a `file://` address, so the page must be served through a local server.
