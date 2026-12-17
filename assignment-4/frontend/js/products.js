// Home page: load products from the API and draw the grid
const grid = document.querySelector('#product-grid');
const cardTemplate = document.querySelector('#product-card-template');
let products = [];

// copy the card layout from the <template> in index.html and fill in one product
function createCard(p) {
  const card = cardTemplate.content.cloneNode(true);
  const link = `product.html?id=${p._id}`;
  card.querySelector('[data-field="image-link"]').href = link;
  const img = card.querySelector('[data-field="image"]');
  img.src = p.image;
  img.alt = p.name;
  const name = card.querySelector('[data-field="name"]');
  name.href = link;
  name.textContent = p.name;
  card.querySelector('[data-field="price"]').textContent = `$${p.price.toFixed(2)}`;
  card.querySelector('button').dataset.id = p._id;
  return card;
}

async function loadProducts() {
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error();
    products = (await res.json()).data;
    grid.replaceChildren(...products.map(createCard));
  } catch (error) {
    document.querySelector('#message').textContent = 'Could not load products.';
  }
}

// event delegation: one listener for all buttons
grid.addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (id) addToCart(products.find((p) => p._id === id));
});

loadProducts();
