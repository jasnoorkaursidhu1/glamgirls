// ===== PRODUCT DATA =====
const products = [
  {
    id: 1, name: "Elegant Silk Wrap Dress", price: 89.99, category: "dresses", featured: true,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop",
    description: "A luxurious silk wrap dress in soft blush pink. Perfect for any occasion.",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 2, name: "Floral Summer Midi", price: 59.50, category: "dresses", featured: true,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop",
    description: "Lightweight midi dress with a delicate floral print. Ideal for sunny days.",
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 3, name: "Classic White Satin Top", price: 45.00, category: "tops", featured: false,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800&auto=format&fit=crop",
    description: "A versatile satin top that adds elegance to any outfit.",
    sizes: ["S", "M", "L"]
  },
  {
    id: 4, name: "Beige Cashmere Sweater", price: 120.00, category: "tops", featured: true,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop",
    description: "Ultra-soft cashmere sweater in a timeless beige hue.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5, name: "Gold Pendant Necklace", price: 35.00, category: "accessories", featured: false,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    description: "A dainty gold necklace with a minimalist pendant. Perfect for layering.",
    sizes: ["One Size"]
  },
  {
    id: 6, name: "Quilted Leather Handbag", price: 75.00, category: "accessories", featured: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
    description: "Chic quilted handbag in classic black with gold-tone hardware.",
    sizes: ["One Size"]
  },
  {
    id: 7, name: "Velvet Slip Dress", price: 65.00, category: "dresses", featured: false,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
    description: "Midnight velvet slip dress with adjustable straps. Simple yet sophisticated.",
    sizes: ["S", "M", "L"]
  },
  {
    id: 8, name: "Linen Button-Down", price: 55.00, category: "tops", featured: false,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
    description: "Breathable linen shirt in crisp white. A minimalist wardrobe staple.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 9, name: "Pearl Drop Earrings", price: 28.00, category: "accessories", featured: false,
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    description: "Elegant pearl drop earrings that complement any look.",
    sizes: ["One Size"]
  }
];

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('glamgirls_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('glamgirls_wishlist') || '[]');

function saveCart() {
  localStorage.setItem('glamgirls_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartSidebar();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cartBadge').forEach(el => el.textContent = count);
}

// ===== PRODUCT CARD RENDERER =====
function renderProductCard(product) {
  const isWished = wishlist.includes(product.id);
  return `
    <div class="product-card" id="pc-${product.id}">
      <a class="product-img-wrap" href="#">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-card-overlay">
          <button class="quick-add-btn" onclick="quickAdd(event, ${product.id})">
            <i class="fas fa-shopping-bag"></i> Quick Add
          </button>
        </div>
      </a>
      <button class="wish-btn ${isWished ? 'active' : ''}" onclick="toggleWish(${product.id}, this)" title="Wishlist">
        <i class="${isWished ? 'fas' : 'far'} fa-heart"></i>
      </button>
      <div class="product-info">
        <p class="product-cat">${product.category}</p>
        <p class="product-name">${product.name}</p>
        <p class="product-price">$${product.price.toFixed(2)}</p>
      </div>
    </div>
  `;
}

// ===== CART FUNCTIONS =====
function quickAdd(e, productId) {
  e.preventDefault();
  e.stopPropagation();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const size = product.sizes[0];
  const existing = cart.find(i => i.id === productId && i.size === size);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, size, qty: 1 });
  }
  saveCart();
  showToast(`"${product.name}" added to cart 🛍️`);
  openCart();
}

function removeFromCart(id, size) {
  cart = cart.filter(i => !(i.id === id && i.size === size));
  saveCart();
}

function changeQty(id, size, delta) {
  const item = cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
}

// ===== CART SIDEBAR =====
function openCart() {
  const sidebar = document.getElementById('cartSidebar');
  const backdrop = document.getElementById('cartBackdrop');
  if (sidebar) sidebar.classList.add('open');
  if (backdrop) backdrop.classList.add('show');
  renderCartSidebar();
}

function closeCart() {
  const sidebar = document.getElementById('cartSidebar');
  const backdrop = document.getElementById('cartBackdrop');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('show');
}

function renderCartSidebar() {
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-bag" style="font-size:2.5rem;color:#eee;margin-bottom:12px;display:block"></i>Your cart is empty</div>';
    if (footerEl) footerEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">Size: ${item.size}</p>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, '${item.size}', -1)"><i class="fas fa-minus"></i></button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, '${item.size}', 1)"><i class="fas fa-plus"></i></button>
        </div>
        <p class="cart-item-price" style="margin-top:6px">$${(item.price * item.qty).toFixed(2)}</p>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}')"><i class="fas fa-times"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = total >= 100 ? 'Free' : '$9.99';
  const grand = total >= 100 ? total : total + 9.99;

  if (footerEl) footerEl.innerHTML = `
    <div style="font-size:0.85rem;color:var(--muted);margin-bottom:8px;display:flex;justify-content:space-between">
      <span>Shipping</span><span>${shipping}</span>
    </div>
    <div class="cart-total-row"><span>Total</span><span>$${grand.toFixed(2)}</span></div>
    <button class="btn btn-dark btn-full" onclick="handleCheckout()">Checkout</button>
    <button onclick="closeCart()" style="width:100%;text-align:center;margin-top:10px;color:var(--muted);font-size:0.88rem;background:none;border:none;cursor:pointer">Continue Shopping</button>
  `;
}

function handleCheckout() {
  const user = JSON.parse(localStorage.getItem('glamgirls_user') || 'null');
  if (!user) {
    showToast('Please sign in to checkout 🔐');
    setTimeout(() => window.location.href = 'login.html', 1200);
    return;
  }
  cart = [];
  saveCart();
  closeCart();
  showToast('Order placed! Thank you for shopping with GlamGirls 💖');
}

// ===== WISHLIST =====
function toggleWish(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add('active');
    btn.querySelector('i').className = 'fas fa-heart';
    showToast('Added to wishlist 💕');
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.querySelector('i').className = 'far fa-heart';
  }
  localStorage.setItem('glamgirls_wishlist', JSON.stringify(wishlist));
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('You\'re subscribed! Welcome to the GlamGirls community 💌');
  e.target.reset();
}

// ===== NAVBAR SCROLL & HAMBURGER =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
});

document.addEventListener('DOMContentLoaded', () => {
  // Hamburger menu
  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (ham && navLinks) {
    ham.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Update cart badge on every page
  updateCartBadge();

  // Update account icon if logged in
  const user = JSON.parse(localStorage.getItem('glamgirls_user') || 'null');
  const accountIcon = document.getElementById('accountIcon');
  if (user && accountIcon) {
    accountIcon.title = `Hi, ${user.name}`;
  }
});
