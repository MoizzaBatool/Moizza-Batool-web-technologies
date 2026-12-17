// Home page: load products from the API and draw the grid
const grid = document.querySelector('#product-grid');
let products = [];

async function loadProducts() {
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error();
    products = (await res.json()).data;
    grid.innerHTML = products.map((p) => `
      <div class="col">
        <article class="card product-card">
          <a href="product.html?id=${p._id}"><img src="${p.image}" class="card-img-top" alt="${p.name}"></a>
          <div class="card-body">
            <h2 class="h6"><a class="product-name" href="product.html?id=${p._id}">${p.name}</a></h2>
            <p class="price">$${p.price.toFixed(2)}</p>
            <button class="btn btn-cart" data-id="${p._id}">Add to Cart</button>
          </div>
        </article>
      </div>`).join('');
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
