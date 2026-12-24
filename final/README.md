# Assignment 2 – E-commerce Site (Static, Responsive)

**Name:** Moizza Batool Khan  
**Reg. No.:** FA24-BCS-056  
**Course:** CSC336 Web Technologies

## Reference Site

- **Name:** Amazon
- **URL:** https://www.amazon.com

![Amazon homepage (reference)](reference-amazon.png)

## Pages

### 1. `index.html` – Homepage

- Header containing Amazon logo, search bar and cart icon.
- Navigation bar with links.
- Hero banner.
- Grid of 8 product cards containing images, names, prices and Add to Cart buttons.
- Footer with multiple columns of links.

### 2. `product.html` – Product Detail Page

- Larger product image.
- Product name and price.
- Product description.
- Quantity selector.
- Add to Cart button.
- Consistent footer matching the homepage.

**Note:** The cart icon and Add to Cart buttons are included as static interface elements. The selected product card links to the product detail page.

## Technologies Used

### Bootstrap 5.3.3

Bootstrap CSS is included locally through the `css/` folder.

- **Navbar:** Bootstrap navbar classes for layout and styling.
- **Product grid:** `row`, `col`, `row-cols-1`, `row-cols-md-2` and `row-cols-lg-4`.
- **Product page:** Bootstrap grid for arranging product information and images.
- **Utilities:** `container-fluid`, `form-select`, `btn`, `order-*`, `list-unstyled` and `visually-hidden`.

### CSS and Flexbox

Custom styling is implemented in `style.css`.

- Flexbox for header, search bar, cart and product card layouts.
- Product cards use Flexbox to keep buttons aligned at the bottom.
- Custom colours, spacing, typography and image sizing.
- Media queries for responsive layouts.

### Responsive Navigation

The mobile navigation menu uses an HTML checkbox, label and CSS selectors to show and hide navigation links.

## Responsive Behaviour

| Screen Width     | Navbar                | Product Grid | Footer    |
| ---------------- | --------------------- | ------------ | --------- |
| Phone (~375px)   | Hamburger menu        | 1 column     | 1 column  |
| Tablet (~768px)  | Horizontal navigation | 2 columns    | 2 columns |
| Desktop (992px+) | Horizontal navigation | 4 columns    | 4 columns |

The responsive layout is implemented using Bootstrap's grid system and custom CSS media queries.

## Project Structure

```text
assignment-2/
│
├── index.html
├── product.html
├── style.css
├── README.md
│
├── css/
│   └── bootstrap.min.css
│
└── images/
    ├── amazon_logo.png
    ├── hero_image.jpg
    └── product images...
```

## How to Run

1. Open the project folder.
2. Open `index.html` in a web browser.
3. Navigate to the product detail page by clicking the selected product.
4. Test responsiveness using Chrome DevTools Device Toolbar.

Bootstrap CSS is stored locally, so no internet connection is required to load the framework.
