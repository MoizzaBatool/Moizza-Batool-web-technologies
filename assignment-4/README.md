# Assignment 4 – Full-Stack E-commerce Site (Node.js, Express, MongoDB)

**Name:** Moizza Batool Khan  
**Reg. No.:** FA24-BCS-056  
**Course:** CSC336 Web Technologies

## Reference Site

- **Name:** Amazon
- **URL:** https://www.amazon.com

The same reference site and design as Assignments 2 and 3. In this assignment the product data moves from `products.json` into a MongoDB database, and an Express server provides a REST API, user accounts and order storage.

## Pages

### 1. `index.html` – Homepage

- Shared header and footer, with a **Login** / **Logout** link that changes depending on the session.
- Product grid loaded from `GET /api/products`.
- Add to Cart buttons and links to the product page.

### 2. `product.html` – Product Detail Page

- Loads one product from `GET /api/products/:id` using the `id` in the URL.
- Image, name, price, description, quantity selector and Add to Cart button.
- Shows the server's error message if the product does not exist.

### 3. `cart.html` – Cart and Checkout

- Cart is kept in `localStorage` (change quantity, remove items, total).
- Checkout form validated in the browser with regular expressions (name, email, phone, address).
- The order is sent to `POST /api/orders`. If the user is not logged in, they are redirected to the login page.

### 4. `register.html` and `login.html` – Accounts

- Register with name, email and a password of at least 8 characters.
- Log in with email and password.
- Both use the same `auth.js` and return to the homepage on success. Errors from the server are shown on the form.

## Back End

### Server Structure

```text
server/
├── server.js        App setup, middleware, routes, error handling, DB connection
├── seed.js          Fills the database with the 8 products
├── routes/          products.js, auth.js, orders.js
├── controllers/     productController.js, authController.js, orderController.js
├── models/          Product.js, User.js, Order.js
└── middleware/      logger.js, requireLogin.js
```

### API Endpoints

| Method | URL                  | Login required | Description                                      |
| ------ | -------------------- | -------------- | ------------------------------------------------ |
| GET    | `/api/products`      | No             | List all products                                |
| GET    | `/api/products/:id`  | No             | Get one product                                  |
| POST   | `/api/auth/register` | No             | Create an account and log in                     |
| POST   | `/api/auth/login`    | No             | Log in                                           |
| POST   | `/api/auth/logout`   | No             | Log out (destroys the session)                   |
| GET    | `/api/auth/me`       | No             | Tells the frontend whether the user is logged in |
| POST   | `/api/orders`        | Yes (session)  | Place an order                                   |

Responses are JSON: successful ones use `{ "data": ... }` and errors use `{ "error": "message" }` with a suitable status code (400, 401, 404, 409, 500).

### Database (MongoDB with Mongoose)

| Model       | Fields                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------- |
| **Product** | name, price (min 0), description, image                                                                       |
| **User**    | name, email (unique, lowercase), passwordHash                                                                 |
| **Order**   | user (reference), items (product, quantity, price), total, customer (name, email, phone, address), timestamps |

### Authentication and Security

- Passwords are hashed with **bcryptjs** and the plain password is never stored.
- Login uses **express-session**. The browser only receives a session-ID cookie (`httpOnly`, expires after 1 hour).
- The `requireLogin` middleware returns 401 for protected routes when there is no session.
- **Prices are never trusted from the browser.** When an order is placed the server reads each product's price from the database and calculates the total itself, and it rejects invalid ids or quantities.
- Secrets (database address and session secret) are kept in `.env`, which is not pushed to Git.

### Middleware and Error Handling

- `express.json()` reads JSON request bodies.
- `express.static` serves the `frontend/` folder, so the site and the API run on one address.
- A custom `logger` middleware prints every request method and URL.
- A 404 handler answers unknown routes, and a four-parameter error handler turns thrown errors into JSON responses.

## Front End Changes from Assignment 3

- `fetch('products.json')` was replaced by `fetch('/api/...')` calls.
- Added `register.html`, `login.html` and `js/auth.js`.
- `common.js` now calls `/api/auth/me` to show Login or Logout in the header, and logout calls `/api/auth/logout`.
- `cart.js` now sends the order to the server instead of only clearing the cart.
- Product ids are now MongoDB `_id` values.

## Technologies Used

- **Node.js 20+**, **Express 5**
- **MongoDB** with **Mongoose**
- **express-session**, **bcryptjs**, **dotenv**, **nodemon** (development)
- **HTML5**, **CSS3**, **Bootstrap 5.3.3** (local) and plain JavaScript on the front end

## Project Structure

```text
assignment-4/
│
├── README.md
├── .gitignore
│
├── server/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── .env.example
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── middleware/
│
└── frontend/
    ├── index.html
    ├── product.html
    ├── cart.html
    ├── login.html
    ├── register.html
    ├── css/
    │   ├── bootstrap.min.css
    │   └── style.css
    ├── js/
    │   ├── common.js
    │   ├── products.js
    │   ├── product.js
    │   ├── cart.js
    │   └── auth.js
    └── images/
        ├── amazon_logo.png
        ├── hero_image.jpg
        └── products/
```

## How to Run

1. Install **Node.js 20+** and start **MongoDB** locally.
2. In the `server` folder, copy `.env.example` to `.env` if it is missing:

   ```text
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/amazon-a4
   SESSION_SECRET=change-this-secret
   ```

3. Install the packages, load the products and start the server:

   ```bash
   cd server
   npm install
   npm run seed
   npm run dev
   ```

4. Open **http://localhost:5000** in a browser. The server also serves the frontend, so there is no need for Live Server.

`npm start` runs the server without nodemon. `npm run seed` clears the products collection and adds the 8 products again.

## How to Test

1. Browse the homepage and open a product page.
2. Add items to the cart and click **Place Order** on the cart page. You will be sent to the login page.
3. Register a new account, then add items and place the order again to see "Order placed!". The order is saved in the `orders` collection.
4. Use **Logout** in the header and check that ordering asks you to log in again.
