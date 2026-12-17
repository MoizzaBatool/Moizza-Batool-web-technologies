// Product page: product.html?id=...
async function loadProduct() {
  const id = new URLSearchParams(location.search).get('id');
  const res = await fetch('products.json');
  const products = await res.json();
  const p = products.find((item) => item._id === id);
  if (!p) {
    document.querySelector('#message').textContent = 'Product not found';
    return;
  }
  document.querySelector('#product-detail').innerHTML = `
    <div class="col-md-6 text-center"><img src="${p.image}" class="product-detail-img" alt="${p.name}"></div>
    <div class="col-md-6">
      <h1 class="h3">${p.name}</h1>
      <p class="price">$${p.price.toFixed(2)}</p>
      <p>${p.description}</p>
      <div class="qty-row">
        <label for="quantity">Quantity:</label>
        <select id="quantity" class="form-select">
          ${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join('')}
        </select>
      </div>
      <button class="btn btn-cart" id="add">Add to Cart</button>
    </div>`;
  document.querySelector('#add').addEventListener('click', () => {
    addToCart(p, Number(document.querySelector('#quantity').value));
  });
}
loadProduct();
