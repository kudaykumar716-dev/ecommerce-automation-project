document.addEventListener('DOMContentLoaded', async () => { const page = document.body.dataset.page; const outlet = $('#outlet'); const renderProducts = (products) => { outlet.innerHTML = products.map(productCard).join('') || '<div class="empty">Nothing found here yet.</div>'; }; try {
  if (page === 'home') { const { products } = await api.get('/products?featured=true&limit=4'); $('#featured-products').innerHTML = products.map(productCard).join(''); }
  if (['products', 'search'].includes(page)) { const params = new URLSearchParams(location.search); const load = async () => { const q = $('#search')?.value || params.get('q') || ''; const category = $('#category')?.value || ''; const { products } = await api.get(`/products?limit=24&q=${encodeURIComponent(q)}${category ? `&category=${category}` : ''}`); renderProducts(products); }; $('#search')?.addEventListener('input', debounce(load, 350)); $('#category')?.addEventListener('change', load); load(); }
  if (page === 'categories') { const { categories } = await api.get('/categories'); outlet.innerHTML = categories.map((c) => `<a class="collection" href="/pages/products.html?category=${c._id}"><h3>${c.name}</h3></a>`).join(''); }
  if (page === 'product') { const { product, reviews, related } = await api.get(`/products/${new URLSearchParams(location.search).get('slug')}`); $('#product-detail').innerHTML = `<div class="detail-image" style="background-image:url('${product.images?.[0]}')"></div><div><p class="eyebrow">${product.category.name}</p><h1>${product.name}</h1><p class="rating">★★★★★ <small>${product.reviewCount} reviews</small></p><p class="price">${money(product.price)}</p><p>${product.description}</p><div class="quantity"><button id="minus">−</button><b id="qty">1</b><button id="plus">+</button></div><button class="button" data-add="${product._id}">Add to bag →</button></div>`; $('#plus').onclick = () => $('#qty').textContent++; $('#minus').onclick = () => $('#qty').textContent = Math.max(1, +$('#qty').textContent - 1); $('#related').innerHTML = related.map(productCard).join(''); $('#reviews').innerHTML = reviews.map((r) => `<article class="form-card"><b>${r.user.name}</b><div class="rating">${'★'.repeat(r.rating)}</div><p>${r.comment}</p></article>`).join(''); }
  if (page === 'cart') renderCart(); if (page === 'wishlist') renderWishlist(); if (page === 'orders') renderOrders(); if (page === 'addresses') renderAddresses(); if (page === 'admin') renderAdmin();
} catch (error) { if (outlet) outlet.innerHTML = `<div class="empty"><h3>We couldn’t load this page</h3><p>${error.message}</p></div>`; } });
const debounce = (fn, ms) => { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }; };
async function renderCart(){const {cart}=await api.get('/cart');const items=cart.items;$('#cart-items').innerHTML=items.map(i=>`<div class="cart-row"><div class="cart-thumb" style="background-image:url('${i.product.images?.[0]}')"></div><div><h3>${i.product.name}</h3><small>${money(i.product.price)} × ${i.quantity}</small></div><button class="icon-button" data-remove="${i._id}">×</button></div>`).join('')||'<div class="empty">Your bag is waiting for something beautiful.</div>';$('#cart-total').textContent=money(items.reduce((s,i)=>s+i.product.price*i.quantity,0));$$('[data-remove]').forEach(b=>b.onclick=async()=>{await api.delete(`/cart/items/${b.dataset.remove}`);renderCart();updateCartCount()})}
async function renderWishlist(){const {wishlist}=await api.get('/wishlist');$('#outlet').innerHTML=wishlist.products.map(productCard).join('')||'<div class="empty">Your wishlist is beautifully empty.</div>'}
async function renderOrders(){const {orders}=await api.get('/orders');$('#outlet').innerHTML=orders.map(o=>`<article class="form-card"><p class="eyebrow">${o.status}</p><h3>${o.orderNumber}</h3><p>${o.items.length} pieces · ${money(o.total)}</p><small>${new Date(o.createdAt).toLocaleDateString()}</small></article>`).join('')||'<div class="empty">No orders yet.</div>'}
async function renderAddresses(){const {addresses}=await api.get('/addresses');$('#outlet').innerHTML=addresses.map(a=>`<article class="form-card"><h3>${a.label||'Address'}</h3><p>${a.fullName}<br>${a.line1}, ${a.city}<br>${a.state} ${a.postalCode}</p></article>`).join('')||'<div class="empty">No saved addresses.</div>'}
async function renderAdmin(){const {stats}=await api.get('/admin/dashboard');$('#admin-stats').innerHTML=Object.entries(stats).map(([k,v])=>`<div class="stat"><small>${k}</small><strong>${k==='revenue'?money(v):v}</strong></div>`).join('');const {orders}=await api.get('/orders');$('#admin-table').innerHTML=orders.slice(0,10).map(o=>`<tr><td>${o.orderNumber}</td><td>${o.user?.name||'Customer'}</td><td>${o.status}</td><td>${money(o.total)}</td></tr>`).join('')}

// Catalog rendering is intentionally self-contained so it still works while shared UI fragments load.
window.addEventListener('load', async () => {
  const target = document.body.dataset.page === 'home' ? document.querySelector('#featured-products') : document.querySelector('#outlet');
  if (!target || !['home', 'products', 'search'].includes(document.body.dataset.page)) return;
  try {
    const response = await fetch('/api/products?limit=24');
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || 'Unable to load products');
    const cards = payload.products.map((product) => {
      const image = product.images?.[0] || 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=75';
      const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'USD' }).format(product.price);
      return `<article class="product-card"><div class="product-image" style="background-image:url('${image}')"><a class="quick-add" href="/pages/product.html?slug=${product.slug}">View product</a></div><div class="product-meta"><small>${product.category?.name || 'Aurelia Home'}</small><a href="/pages/product.html?slug=${product.slug}"><h3>${product.name}</h3></a><p>${price}</p></div></article>`;
    });
    target.innerHTML = cards.join('') || '<div class="empty">No products have been added yet.</div>';
  } catch (error) {
    target.innerHTML = `<div class="empty"><h3>Products could not load</h3><p>${error.message}</p></div>`;
  }
});
