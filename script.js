// ===== Final script.js — Full product list + cart + search + theme toggle =====

// ---------- FULL PRODUCT DATA ----------
const BRANDS = {
  'GITS': [
    { id:'GITS-001', name: 'Basundi Mix 125 G', price: 99 },
    { id:'GITS-002', name: 'Dahi Vada Mix 200 G', price: 110 },
    { id:'GITS-003', name: 'Idli Mix 200 G', price: 80 },
    { id:'GITS-004', name: 'Khamman Dhokla Mix 180 G', price: 75 },
    { id:'GITS-005', name: 'Khatta Dhokla Mix 200 G', price: 75 },
    { id:'GITS-006', name: 'Kheer Mix Rice 100 G', price: 75 },
    { id:'GITS-007', name: 'Rabadi Mix 100 G', price: 99 },
    { id:'GITS-008', name: 'Rava Dosa Mix 200 G', price: 80 },
    { id:'GITS-009', name: 'Rava Idali Mix 200 G', price: 80 },
    { id:'GITS-010', name: 'Kheer Mix Vermicelli 100 G', price: 75 },
    { id:'GITS-011', name: 'Sonpapadi 250 G', price: 75 },
    { id:'GITS-012', name: 'Dosa Mix 200 G Stand Up', price: 80 },
    { id:'GITS-013', name: 'Gulab Jamun Stand Up 200 G', price: 125 },
    { id:'GITS-014', name: 'Gulab Jamun Mix 500 G Pouch', price: 245 },
    { id:'GITS-015', name: 'Gulab Jamun Mix 100 G Pouch', price: 85 },
    { id:'GITS-016', name: 'Gulab Jamun 225 G Can', price: 65 },
    { id:'GITS-017', name: 'Gulab Jamun 500 G Can', price: 125 },
    { id:'GITS-018', name: 'Rasgulla 500 G Can', price: 125 },
    { id:'GITS-019', name: 'Ghee 1 Ltr Jar', price: 755 },
    { id:'GITS-020', name: 'Ghee 100 ml Jar', price: 99 },
    { id:'GITS-021', name: 'Ghee 200 ml Jar', price: 175 },
    { id:'GITS-022', name: 'Ghee 500 ml Jar', price: 385 },
    { id:'GITS-023', name: 'Ghee 20 ml Pouch', price: 20 }
  ],
  'SAWAI': [
    { id:'SAWAI-001', name: 'Bharali Wangi', price: 30 },
    { id:'SAWAI-002', name: 'Shev Bhaji', price: 30 },
    { id:'SAWAI-003', name: 'Pavbhaji', price: 30 },
    { id:'SAWAI-004', name: 'Kolhapuri Misal', price: 30 },
    { id:'SAWAI-005', name: 'Nashik Misal', price: 30 },
    { id:'SAWAI-006', name: 'Puneri Misal', price: 30 },
    { id:'SAWAI-007', name: 'Veg Biryani', price: 30 },
    { id:'SAWAI-008', name: 'Fish Fry', price: 30 },
    { id:'SAWAI-009', name: 'Fish Rassa', price: 30 },
    { id:'SAWAI-010', name: 'Anda Rassa', price: 30 },
    { id:'SAWAI-011', name: 'Chicken Biryani', price: 30 },
    { id:'SAWAI-012', name: 'Chicken Rassa Kolhapuri', price: 30 },
    { id:'SAWAI-013', name: 'Chicken Rassa Malvani', price: 30 },
    { id:'SAWAI-014', name: 'Chicken Rassa Khandeshi', price: 30 },
    { id:'SAWAI-015', name: 'Chicken Sukkha', price: 30 },
    { id:'SAWAI-016', name: 'Mutton Biryani', price: 30 },
    { id:'SAWAI-017', name: 'Mutton Rassa Kolhapuri', price: 30 },
    { id:'SAWAI-018', name: 'Mutton Rassa Khandeshi', price: 30 },
    { id:'SAWAI-019', name: 'Mutton Sukkha', price: 30 },
    { id:'SAWAI-020', name: 'Dhangari Mutton Kalwan', price: 30 },
    { id:'SAWAI-021', name: 'Kolhapuri Thecha 30/-', price: 30 },
    { id:'SAWAI-022', name: 'Kolhapuri Thecha 17/-', price: 17 },
    { id:'SAWAI-023', name: 'Javas Chutney', price: 50 },
    { id:'SAWAI-024', name: 'Karala Chutney', price: 50 },
    { id:'SAWAI-025', name: 'Shengdana Chutney', price: 50 },
    { id:'SAWAI-026', name: 'Lasun Chutney', price: 50 },
    { id:'SAWAI-027', name: 'Kal Watan', price: 25 },
    { id:'SAWAI-028', name: 'Lal Watan', price: 25 },
    { id:'SAWAI-029', name: 'Kanda Lasun 15 Gm', price: 10 },
    { id:'SAWAI-030', name: 'Kanda Lasun 200 Gm', price: 63 },
    { id:'SAWAI-031', name: 'Kala Masala 20 Gm', price: 10 },
    { id:'SAWAI-032', name: 'Kala Masala 200 Gm', price: 120 },
    { id:'SAWAI-033', name: 'Chicken Rassa Saoji', price: 30 },
    { id:'SAWAI-034', name: 'Mutton Rassa Saoji', price: 30 },
    { id:'SAWAI-035', name: 'Chicken Rassa Varhadi', price: 30 },
    { id:'SAWAI-036', name: 'Mutton Rassa Varhadi', price: 30 },
    { id:'SAWAI-037', name: 'Kanda Lasun 500 Gm', price: 120 },
    { id:'SAWAI-038', name: 'Red Chilli 200 Gm', price: 120 },
    { id:'SAWAI-039', name: 'Haldi Powder 200 Gm', price: 110 },
    { id:'SAWAI-040', name: 'Dhana Powder 200 Gm', price: 85 },
    { id:'SAWAI-041', name: 'Goda Masala 200 Gm', price: 86 },
    { id:'SAWAI-042', name: 'Mango Pickle 200 Gm Jar', price: 65 }
  ]
};

// ---------- HELPERS ----------
function saveCart(cart){ localStorage.setItem('cartData', JSON.stringify(cart)); }
function loadCart(){ return JSON.parse(localStorage.getItem('cartData') || '{}'); }
function findProduct(id){
  for(const b in BRANDS){ const p = BRANDS[b].find(x => x.id === id); if(p) return p; }
  return null;
}

// ---------- RENDER PRODUCTS (text-only cards) ----------
function renderProducts(){
  const cont = document.getElementById('productsContainer');
  if(!cont) return;
  cont.innerHTML = '';
  for(const b in BRANDS){
    const h = document.createElement('h3'); h.className='brand-title'; h.textContent = b + ' PRODUCTS';
    cont.appendChild(h);
    BRANDS[b].forEach(p => {
      const card = document.createElement('div'); card.className = 'card';
      card.innerHTML = `
        <div class="title">${p.name}</div>
        <div class="price">₹${p.price}</div>
        <div class="controls-row">
          <div class="qty">
            <button onclick="decreaseQty('${p.id}')">-</button>
            <input id="qty_${p.id}" value="1">
            <button onclick="increaseQty('${p.id}')">+</button>
          </div>
          <button class="add-btn" onclick="addToCart('${p.id}')">Add</button>
        </div>`;
      cont.appendChild(card);
    });
  }
}

// ---------- QUANTITY ----------
function increaseQty(id){ const el = document.getElementById('qty_'+id); if(el) el.value = parseInt(el.value || '0') + 1; }
function decreaseQty(id){ const el = document.getElementById('qty_'+id); if(el && parseInt(el.value) > 1) el.value = parseInt(el.value) - 1; }

// ---------- CART ----------
function addToCart(id){
  const cart = loadCart();
  const qtyEl = document.getElementById('qty_'+id);
  const q = qtyEl ? parseInt(qtyEl.value || '1') : 1;
  cart[id] = (cart[id] || 0) + q;
  saveCart(cart);
  updateMiniCart();
  // small feedback
  alert('Added to cart: ' + findProduct(id).name + ' x' + q);
}

function updateMiniCart(){
  const cart = loadCart(); let count = 0, total = 0;
  for(const id in cart){ const p = findProduct(id); if(p){ count += cart[id]; total += p.price * cart[id]; } }
  const cEls = document.querySelectorAll('#cartCount, #cartCount2, #cartCount3');
  const tEls = document.querySelectorAll('#cartTotal, #cartTotal2, #cartTotal3');
  cEls.forEach(e => e && (e.textContent = count));
  tEls.forEach(e => e && (e.textContent = total.toFixed(0)));
}
document.addEventListener('DOMContentLoaded', updateMiniCart);

// ---------- RENDER CART PAGE ----------
function renderCart(){
  const cont = document.getElementById('cartContainer');
  if(!cont) return;
  const cart = loadCart();
  if(!Object.keys(cart).length){ cont.innerHTML = '<p>Your cart is empty.</p>'; return; }
  let html = `<table class="cart-table"><tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th><th></th></tr>`;
  let total = 0;
  for(const id in cart){
    const p = findProduct(id);
    if(!p) continue;
    const t = p.price * cart[id]; total += t;
    html += `<tr>
      <td>${p.name}</td>
      <td>${cart[id]}</td>
      <td>₹${p.price}</td>
      <td>₹${t}</td>
      <td><button onclick="removeItem('${id}')" class="btn-outline">×</button></td>
    </tr>`;
  }
  html += `</table><h3>Total: ₹${total}</h3>`;
  cont.innerHTML = html;
}
document.addEventListener('DOMContentLoaded', renderCart);

function removeItem(id){
  const cart = loadCart(); delete cart[id]; saveCart(cart); renderCart(); updateMiniCart();
}

// clear cart button (if present)
document.addEventListener('DOMContentLoaded', ()=>{
  const clear = document.getElementById('clearCart');
  if(clear) clear.addEventListener('click', ()=>{
    localStorage.removeItem('cartData'); renderCart(); updateMiniCart();
  });
});

// ---------- SEARCH & SORT ----------
document.addEventListener('DOMContentLoaded', ()=>{
  const s = document.getElementById('searchInput'), so = document.getElementById('sortSelect');
  if(s && so){
    s.addEventListener('input', filterProducts);
    so.addEventListener('change', filterProducts);
  }
});

function filterProducts(){
  const s = document.getElementById('searchInput'); const so = document.getElementById('sortSelect');
  if(!s || !so) return;
  const q = s.value.trim().toLowerCase(); const sort = so.value;
  const cont = document.getElementById('productsContainer'); if(!cont) return;
  cont.innerHTML = '';
  let all = [];
  for(const b in BRANDS) all = all.concat(BRANDS[b]);
  let f = all.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  if(sort === 'az') f.sort((a,b)=> a.name.localeCompare(b.name));
  if(sort === 'za') f.sort((a,b)=> b.name.localeCompare(a.name));
  if(sort === 'low') f.sort((a,b)=> a.price - b.price);
  if(sort === 'high') f.sort((a,b)=> b.price - a.price);
  f.forEach(p=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `<div class="title">${p.name}</div><div class="price">₹${p.price}</div>
      <div class="controls-row">
        <div class="qty">
          <button onclick="decreaseQty('${p.id}')">-</button>
          <input id="qty_${p.id}" value="1">
          <button onclick="increaseQty('${p.id}')">+</button>
        </div>
        <button class="add-btn" onclick="addToCart('${p.id}')">Add</button>
      </div>`;
    cont.appendChild(card);
  });
}

// ---------- WHATSAPP PREVIEW & SEND ----------
document.addEventListener('DOMContentLoaded', ()=>{
  const preview = document.getElementById('previewOrder');
  if(!preview) return;
  preview.addEventListener('click', ()=>{
    const cart = loadCart();
    if(!Object.keys(cart).length) return alert('Cart is empty!');
    let lines = ['🧾 Order — SHREE DATTAREKHA ENTERPRISE',''];
    for(const id in cart){
      const p = findProduct(id);
      if(p) lines.push(`${p.name} x${cart[id]} = ₹${(p.price*cart[id]).toFixed(2)}`);
    }
    const total = Object.keys(cart).reduce((t,k)=>{const p=findProduct(k); return p? t + p.price * cart[k] : t;},0);
    lines.push('', `Total: ₹${total.toFixed(2)}`);

    const waText = document.getElementById('waText'); if(waText) waText.textContent = lines.join('\n');
    const modal = document.getElementById('waPreview'); if(modal) modal.style.display = 'flex';
  });
});

// close / send handlers
document.addEventListener('DOMContentLoaded', ()=>{
  const close = document.getElementById('closePreview');
  if(close) close.addEventListener('click', ()=>{ const modal=document.getElementById('waPreview'); if(modal) modal.style.display='none'; });

  const send = document.getElementById('sendWhatsApp');
  if(send) send.addEventListener('click', ()=>{
    const txt = document.getElementById('waText'); if(!txt) return;
    const phone = '919503984711'; // your WhatsApp number
    const msg = encodeURIComponent(txt.textContent || '');
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
    const modal = document.getElementById('waPreview'); if(modal) modal.style.display='none';
  });

  window.addEventListener('click', (e)=>{ const modal = document.getElementById('waPreview'); if(modal && e.target === modal) modal.style.display = 'none'; });
});

// ---------- THEME TOGGLE (top-right) ----------
document.addEventListener('DOMContentLoaded', ()=>{
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') document.body.classList.add('dark');
  if(themeBtn) themeBtn.textContent = document.body.classList.contains('dark') ? '🌞' : '🌙';
  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      themeBtn.textContent = isDark ? '🌞' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
});

// ---------- INITIAL RENDER ON LOAD ----------
document.addEventListener('DOMContentLoaded', ()=>{
  renderProducts();
  renderCart();
  updateMiniCart();
});
