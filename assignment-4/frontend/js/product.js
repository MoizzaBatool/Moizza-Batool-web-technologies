// Product page: product.html?id=...
async function loadProduct() {
  const id = new URLSearchParams(location.search).get('id');
  const res = await fetch(`/api/products/${id}`);
  const body = await res.json();
  if (!res.ok) {
    document.querySelector('#message').textContent = body.error;
    return;
  }
  const p = body.data;
  // copy the layout from the <template> in product.html and fill in the product
  const detail = document.querySelector('#product-detail-template').content.cloneNode(true);
  const img = detail.querySelector('[data-field="image"]');
  img.src = p.image;
  img.alt = p.name;
  detail.querySelector('[data-field="name"]').textContent = p.name;
  detail.querySelector('[data-field="price"]').textContent = `$${p.price.toFixed(2)}`;
  detail.querySelector('[data-field="description"]').textContent = p.description;
  document.querySelector('#product-detail').replaceChildren(detail);

  document.querySelector('#add').addEventListener('click', () => {
    addToCart(p, Number(document.querySelector('#quantity').value));
  });
}
loadProduct();
