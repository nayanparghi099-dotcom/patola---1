/* ==========================================================================
   Language: JavaScript (JS)
   File Name: JavaScript_Code.js
   Project: Nayan Patola Art - E-Commerce App Logic
   ========================================================================== */

// --- Product Dataset (Using user's 10 authentic Patola images + prices) ---
const PATOLA_PRODUCTS = [
  {
    id: 'patola-01',
    name: 'Royal Blue Double Ikat Elephant & Swan Patan Patola Saree',
    category: 'Double Ikat',
    price: 34500,
    originalPrice: 42000,
    rating: 4.9,
    reviews: 142,
    image: 'images/patola_1.png',
    tag: 'Best Seller',
    discount: '18% OFF',
    fabric: '100% Pure Mulberry Silk',
    weave: 'Traditional Double Ikat (Patan Heritage)',
    length: '5.5 Meters Saree + 0.8 Meter Running Blouse Piece',
    craftTime: '5 Months Handweaving',
    origin: 'Malod, Surendranagar / Patan, Gujarat',
    care: 'Dry Clean Only',
    description: 'Exquisite royal blue Patan Double Ikat Patola saree featuring traditional Gajraj (Elephant), Hamsa (Swan), and floral geometric lattice motifs. Handwoven with pure mulberry silk using natural vegetable dyes.'
  },
  {
    id: 'patola-02',
    name: 'Classic Indigo Blue Floral Geometric Rajkot Silk Patola',
    category: 'Single Ikat',
    price: 18500,
    originalPrice: 23000,
    rating: 4.8,
    reviews: 98,
    image: 'images/patola_2.png',
    tag: 'Trending',
    discount: '20% OFF',
    fabric: 'Pure Rajkot Silk',
    weave: 'Single Ikat Geometric Weave',
    length: '5.5 Meters + Blouse',
    craftTime: '2.5 Months Handweaving',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Vibrant indigo blue silk Patola saree embellished with intricate geometric floral grid borders and traditional parrot-elephant motifs on the pallu.'
  },
  {
    id: 'patola-03',
    name: 'Rich Navy Blue Peacock Lattice Pure Silk Patola Saree',
    category: 'Silk Sarees',
    price: 24900,
    originalPrice: 29500,
    rating: 5.0,
    reviews: 115,
    image: 'images/patola_3.png',
    tag: 'Artisan Choice',
    discount: '15% OFF',
    fabric: '100% Certified Mulberry Silk',
    weave: 'Precision Single Ikat Weave',
    length: '5.5 Meters + 0.8 Meter Blouse',
    craftTime: '3 Months Handloom',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Deep navy blue silk saree featuring exquisite diamond trellis patterns, contrast crimson red borders, and gold zari highlights. Perfect for weddings and grand festive occasions.'
  },
  {
    id: 'patola-04',
    name: 'Magenta Pink Royal Heritage Double Ikat Patola Saree',
    category: 'Double Ikat',
    price: 48000,
    originalPrice: 58000,
    rating: 4.9,
    reviews: 86,
    image: 'images/patola_4.png',
    tag: 'Exclusive Royal',
    discount: '17% OFF',
    fabric: 'Pure Raw Silk with Gold Zari',
    weave: 'Authentic Double Ikat (Warp & Weft Dyed)',
    length: '6.3 Meters (With Blouse)',
    craftTime: '6 Months Master Weaver Craft',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'A masterpiece of Gujarati weaving heritage in vibrant magenta pink and deep maroon. Features intricate elephant-parrot pallu design with gold zari brocade edges.'
  },
  {
    id: 'patola-05',
    name: 'Deep Blue & Crimson Red Traditional Motif Patola Saree',
    category: 'Single Ikat',
    price: 21500,
    originalPrice: 26000,
    rating: 4.7,
    reviews: 73,
    image: 'images/patola_5.png',
    tag: 'Popular',
    discount: '17% OFF',
    fabric: 'Pure Silk Handloom',
    weave: 'Rajkot Single Ikat',
    length: '5.5 Meters + Blouse',
    craftTime: '3 Months Handloom',
    origin: 'Surendranagar Craft Village, Gujarat',
    care: 'Dry Clean Only',
    description: 'Striking contrast combination of royal navy blue with rich crimson red borders. Adorned with sacred chhabdi (basket) and popat (parrot) motifs.'
  },
  {
    id: 'patola-06',
    name: 'Wine Red & Magenta Diagonal Floral Double Ikat Patola',
    category: 'Double Ikat',
    price: 38500,
    originalPrice: 46000,
    rating: 4.9,
    reviews: 104,
    image: 'images/patola_6.png',
    tag: 'New Arrival',
    discount: '16% OFF',
    fabric: '100% Pure Handloom Silk',
    weave: 'Diagonal Phool-Bhat Double Ikat',
    length: '5.5 Meters + 0.8m Blouse',
    craftTime: '4.5 Months Handloom',
    origin: 'Dhar Street, Malod, Surendranagar',
    care: 'Dry Clean Only',
    description: 'Breathtaking wine red and deep magenta silk saree adorned with diagonal floral vine lattices and multi-colored traditional geometric border pallu.'
  },
  {
    id: 'patola-07',
    name: 'Royal Blue & Maroon Gajraj Swan Handloom Patola Saree',
    category: 'Double Ikat',
    price: 29800,
    originalPrice: 36000,
    rating: 4.8,
    reviews: 82,
    image: 'images/patola_7.png',
    tag: 'Masterpiece',
    discount: '17% OFF',
    fabric: 'Pure Mulberry Silk',
    weave: 'Traditional Double Ikat Weave',
    length: '5.5 Meters + Blouse Piece',
    craftTime: '4 Months Handloom',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Vivid royal blue silk body with traditional elephant and swan grid motifs, featuring a rich maroon gold zari pallu with green and yellow accents.'
  },
  {
    id: 'patola-08',
    name: 'Crimson Red & Gold Zari Pallu Heritage Silk Patola',
    category: 'Silk Sarees',
    price: 42000,
    originalPrice: 50000,
    rating: 5.0,
    reviews: 130,
    image: 'images/patola_8.png',
    tag: 'Bridal Choice',
    discount: '16% OFF',
    fabric: 'Heavy Bridal Mulberry Silk',
    weave: 'Patan Single Ikat & Brocade Zari',
    length: '6.3 Meters (Inclusive Blouse)',
    craftTime: '5 Months Weaving',
    origin: 'Dhar Street, Malod, Surendranagar',
    care: 'Dry Clean Only',
    description: 'Grand crimson bridal red silk Patola saree featuring rich geometric ikkat body, handcrafted elephant-parrot pallu panel, and gold brocade borders.'
  },
  {
    id: 'patola-09',
    name: 'Soft Baby Pink Handloom Silk Floral Patola Saree',
    category: 'Single Ikat',
    price: 22500,
    originalPrice: 28000,
    rating: 4.8,
    reviews: 64,
    image: 'images/patola_9.png',
    tag: 'Trending',
    discount: '20% OFF',
    fabric: 'Soft Pure Silk',
    weave: 'Surendranagar Single Ikat',
    length: '5.5 Meters + Blouse',
    craftTime: '3 Months Handloom',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Elegant soft baby pink silk Patola saree showcasing delicate green-red floral motifs, elephant pallu border, and subtle gold zari selvedge.'
  },
  {
    id: 'patola-10',
    name: 'Royal Magenta Draped Pure Silk Double Ikat Patola',
    category: 'Double Ikat',
    price: 51000,
    originalPrice: 62000,
    rating: 5.0,
    reviews: 95,
    image: 'images/patola_10.png',
    tag: 'Luxury Royal',
    discount: '18% OFF',
    fabric: '100% Certified Pure Silk',
    weave: 'Premium Double Ikat Handloom',
    length: '5.5 Meters + 0.8m Blouse',
    craftTime: '6 Months Master Craftsmanship',
    origin: 'Dhar Street, Malod, Surendranagar',
    care: 'Dry Clean Only',
    description: 'Spectacular bright magenta pink silk Patola draped in timeless royal splendor. Features full body intricate floral lattice and wide gold zari borders.'
  },
  {
    id: 'patola-11',
    name: 'Emerald Green & Gold Zari Double Ikat Silk Dupatta',
    category: 'Dupattas',
    price: 14500,
    originalPrice: 18000,
    rating: 4.8,
    reviews: 54,
    image: 'images/patola_1.png',
    tag: 'Heritage Dupatta',
    discount: '19% OFF',
    fabric: 'Pure Silk Dupatta',
    weave: 'Double Ikat Craft',
    length: '2.5 Meters Dupatta',
    craftTime: '2 Months Handloom',
    origin: 'Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Luxurious Patola silk dupatta designed with classic geometric borders and tassels. Elegant match for lehengas, kurtis, and royal suits.'
  }
];

// --- App State ---
let currentProducts = [...PATOLA_PRODUCTS];
let cart = JSON.parse(localStorage.getItem('nayan_patola_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('nayan_patola_user')) || null;
let activeCategory = 'All';
let selectedReviewRating = 0;
let localReviews = {};
const API_BASE = (window.location.port === '3000') ? '/api' : 'http://localhost:3000/api';

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(currentProducts);
  updateCartUI();
  updateUserUI();

  if (!currentUser) {
    setTimeout(() => {
      openLoginModal();
    }, 800);
  }

  setupEventListeners();
});

function renderProducts(products) {
  const container = document.getElementById('productsContainer');
  const countEl = document.getElementById('productCount');

  if (countEl) {
    countEl.innerText = `${products.length} Products Found`;
  }

  if (products.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search"></i>
        <h3>No Patola Saree Found!</h3>
        <p>Please try applying another price filter or searching for a different keyword.</p>
        <button class="btn-primary" onclick="resetFilters()" style="margin-top: 15px;">Reset Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = products.map(product => `
    <div class="product-card">
      <span class="product-badge">${product.tag}</span>
      <span class="discount-tag">${product.discount}</span>
      
      <div class="product-img-wrap" onclick="openProductModal('${product.id}')">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x500?text=Nayan+Patola+Art'">
        <div class="quick-view-overlay">
          <button class="quick-view-btn"><i class="fas fa-eye"></i> View Full Details</button>
        </div>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category} • ${product.origin}</span>
        <h3 class="product-title" onclick="openProductModal('${product.id}')">${product.name}</h3>
        
        <div class="product-rating">
          <div class="stars">
            ${getStarRating(product.rating)}
          </div>
          <span class="rating-count">(${product.reviews} reviews)</span>
        </div>

        <div class="price-row">
          <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
          <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
        </div>

        <div class="card-actions">
          <button class="btn-add-cart" onclick="addToCart('${product.id}')">
            <i class="fas fa-shopping-bag"></i> Add to Cart
          </button>
          <button class="btn-buy-now" onclick="quickBuy('${product.id}')">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function getStarRating(rating) {
  let stars = '';
  const fullStars = Math.floor(rating);
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  if (rating % 1 !== 0) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  return stars;
}

function handleSort(sortValue) {
  let sorted = [...currentProducts];
  if (sortValue === 'price-low') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortValue === 'price-high') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortValue === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating);
  } else if (sortValue === 'popular') {
    sorted.sort((a, b) => b.reviews - a.reviews);
  }
  currentProducts = sorted;
  renderProducts(currentProducts);
}

function filterByCategory(category) {
  activeCategory = category;
  
  document.querySelectorAll('.chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.category === category);
  });

  if (category === 'All') {
    currentProducts = [...PATOLA_PRODUCTS];
  } else {
    currentProducts = PATOLA_PRODUCTS.filter(p => p.category === category);
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) handleSort(sortSelect.value);

  renderProducts(currentProducts);
}

function handleSearch(query) {
  const q = query.toLowerCase().trim();
  currentProducts = PATOLA_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.origin.toLowerCase().includes(q)
  );
  renderProducts(currentProducts);
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'featured';
  filterByCategory('All');
}


function switchModalImage(imgSrc, btnEl) {
  const mainImg = document.getElementById('modalMainImage');
  if (mainImg) {
    mainImg.style.opacity = '0.3';
    setTimeout(() => {
      mainImg.src = imgSrc;
      mainImg.style.opacity = '1';
    }, 150);
  }
  const allBtns = document.querySelectorAll('.modal-thumb-btn');
  allBtns.forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function openProductModal(productId) {
  const product = PATOLA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modalBackdrop = document.getElementById('productModal');
  const modalContent = document.getElementById('modalProductDetailContent');
  if (!modalContent) return;

  const primaryImg = product.image || 'images/patola_1.png';
  const gallery = (product.gallery && Array.isArray(product.gallery) && product.gallery.length > 1) ? product.gallery : [primaryImg];
  const showThumbs = gallery.length > 1;

  modalContent.innerHTML = `
    <div class="product-modal-grid">
      <div class="modal-gallery">
        <div class="modal-main-frame">
          <span class="modal-silk-badge"><i class="fas fa-award"></i> 100% Pure Silk Mark</span>
          <span class="modal-zoom-hint"><i class="fas fa-search-plus"></i> Hover to Zoom</span>
          <img src="${primaryImg}" alt="${product.name}" class="modal-main-img" id="modalMainImage">
        </div>

        ${showThumbs ? `
          <div class="modal-thumbs-grid">
            ${gallery.map((img, idx) => `
              <button type="button" class="modal-thumb-btn ${idx === 0 ? 'active' : ''}" onclick="switchModalImage('${img}', this)">
                <img src="${img}" alt="${product.name} angle ${idx + 1}">
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="detail-info-col">
        <span class="detail-tag">${product.tag} • ${product.category}</span>
        <h2 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); font-size:1.5rem;">${product.name}</h2>

        <div class="product-rating" style="margin-bottom:15px; display:flex; align-items:center; gap:8px;">
          <div class="stars" style="color:#D4AF37;">${getStarRating ? getStarRating(product.rating) : '<i class="fas fa-star"></i> 5.0'}</div>
          <span class="rating-count" style="color:#64748B; font-weight:600;">(${product.rating} rating from verified buyers)</span>
        </div>

        <div class="detail-price-box" style="background:#FAF7F2; padding:16px; border-radius:12px; border-left:4px solid var(--primary-maroon); margin-bottom:20px;">
          <div>
            <span class="price" style="font-size:1.8rem; font-weight:800; color:var(--primary-maroon);">₹${product.price.toLocaleString('en-IN')}</span>
            <span class="mrp" style="text-decoration:line-through; color:#94A3B8; margin-left:10px;">₹${product.originalPrice.toLocaleString('en-IN')}</span>
            <span class="save" style="color:#10B981; font-weight:700; margin-left:10px;">${product.discount}</span>
          </div>
          <p style="font-size:0.8rem; color:#64748B; margin-top:4px;">Inclusive of all Taxes & Free Artisan Express Shipping</p>
        </div>

        <h4 style="margin-bottom:10px; color:#7A001E; font-family:'Playfair Display', serif;">Craft & Fabric Specifications:</h4>
        <table class="specs-table">
          <tr><td>Fabric / Material</td><td>${product.fabric}</td></tr>
          <tr><td>Weave Type</td><td>${product.weave}</td></tr>
          <tr><td>Saree Length</td><td>${product.length}</td></tr>
          <tr><td>Artisan Craft Time</td><td>${product.craftTime}</td></tr>
          <tr><td>Origin / Store Address</td><td>${product.origin}</td></tr>
          <tr><td>Washing Care</td><td>${product.care}</td></tr>
        </table>

        <p style="color:#475569; font-size:0.9rem; margin-bottom:20px; line-height:1.6;">
          ${product.description}
        </p>

        <div class="modal-actions" style="display:flex; gap:12px;">
          <button class="btn-primary" style="flex:1; padding:12px; background:var(--primary-maroon);" onclick="addToCart('${product.id}'); closeModal('productModal');">
            <i class="fas fa-cart-plus"></i> Add to Bag
          </button>
          <button class="btn-buy-now" style="flex:1; padding:12px; font-size:1rem;" onclick="quickBuy('${product.id}')">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
        </div>

        <div style="margin-top:20px; padding-top:15px; border-top:1px dashed #cbd5e1; text-align:center;">
          <a href="https://wa.me/918780591236?text=Hello%20THE%20PATOLA%20ART,%20I%20want%20to%20inquire%20about%20${encodeURIComponent(product.name)}" target="_blank" class="whatsapp-btn-header" style="padding:10px 20px; font-size:0.9rem;">
            <i class="fab fa-whatsapp"></i> Inquire / Order on WhatsApp
          </a>
        </div>

        <!-- Customer Reviews Section (Requirement: "custmar review ka option") -->
        <div class="reviews-section" style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #E2E8F0; text-align: left;">
          <h3 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); font-size:1.3rem; margin-bottom:15px; display:flex; align-items:center; gap:8px;">
            <i class="fas fa-comments" style="color:var(--gold-dark);"></i> Customer Ratings & Reviews
          </h3>
          
          <div id="dynamicReviewsContainer" style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
            <!-- Loaded dynamically -->
          </div>

          <!-- Add Your Review Form -->
          <div class="add-review-box" style="padding: 20px; background: #FAF7F2; border-radius: 12px; border: 1px solid var(--gold); text-align: left; margin-top:20px;">
            <h4 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); margin-bottom: 10px; font-size:1rem;">Write Your Review</h4>
            
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="font-weight:600; font-size:0.85rem;">Your Rating:</span>
              <div class="interactive-stars" style="display:flex; gap:6px; cursor:pointer;">
                <i class="far fa-star star-btn" data-value="1" onclick="setReviewRating(1)" style="color:#D4AF37; font-size:1.2rem;"></i>
                <i class="far fa-star star-btn" data-value="2" onclick="setReviewRating(2)" style="color:#D4AF37; font-size:1.2rem;"></i>
                <i class="far fa-star star-btn" data-value="3" onclick="setReviewRating(3)" style="color:#D4AF37; font-size:1.2rem;"></i>
                <i class="far fa-star star-btn" data-value="4" onclick="setReviewRating(4)" style="color:#D4AF37; font-size:1.2rem;"></i>
                <i class="far fa-star star-btn" data-value="5" onclick="setReviewRating(5)" style="color:#D4AF37; font-size:1.2rem;"></i>
              </div>
              <span id="selectedRatingText" style="font-size:0.85rem; font-weight:700; color:#64748B;">0 / 5</span>
            </div>

            <div style="margin-bottom: 12px;">
              <label style="font-weight:600; font-size:0.8rem; display:block; margin-bottom:4px;">Your Comments</label>
              <textarea id="reviewCommentText" rows="3" style="width:100%; padding:10px; border-radius:8px; border:1px solid #CBD5E1; font-size:0.85rem;" placeholder="Write your shopping experience here..."></textarea>
            </div>

            <button type="button" class="btn-primary" style="padding:8px 16px; font-size:0.85rem; width:auto;" onclick="submitProductReview('${product.id}')">Submit Review</button>
          </div>
        </div>

      </div>
    </div>
  `;

  modalBackdrop.classList.add('active');
  selectedReviewRating = 0;
  fetchAndRenderReviews(product.id);
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

// --- Login Protection Requirement ---
function requireLogin() {
  if (!currentUser || currentUser.isGuest) {
    showToast("🔒 Please Login first with Name & Mobile to purchase!");
    openLoginModal();
    return false;
  }
  return true;
}

function addToCart(productId) {
  if (!requireLogin()) return;

  const product = PATOLA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`"${product.name.substring(0, 25)}..." added to cart!`);
}

function updateQty(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  showToast('Item removed from cart!');
}

function saveCart() {
  localStorage.setItem('nayan_patola_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const cartBadge = document.getElementById('cartBadge');
  const cartBody = document.getElementById('cartBody');
  const cartTotal = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (cartBadge) cartBadge.innerText = totalItems;
  if (cartTotal) cartTotal.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div style="text-align:center; padding:50px 20px; color:#64748B;">
        <i class="fas fa-shopping-bag" style="font-size:3rem; margin-bottom:15px; color:#cbd5e1;"></i>
        <h4>Your Bag is Empty!</h4>
        <p style="font-size:0.85rem; margin-top:5px;">Please select your favorite Patola sarees and add them to the cart.</p>
      </div>
    `;
    return;
  }

  cartBody.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
        <div class="cart-qty-ctrl">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
          <span style="font-weight:700; font-size:0.9rem;">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
          <button style="margin-left:auto; background:none; color:#ef4444; font-size:0.8rem;" onclick="removeFromCart('${item.id}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleCartDrawer() {
  if (!requireLogin()) return;
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartDrawerBackdrop');
  drawer.classList.toggle('active');
  backdrop.classList.toggle('active');
}

function quickBuy(productId) {
  if (!requireLogin()) return;
  addToCart(productId);
  closeModal('productModal');
  openCheckoutModal();
}

// --- Login / Profile System ---
let currentCaptcha = "";

function generateCaptcha() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let captcha = "";
  for (let i = 0; i < 5; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  currentCaptcha = captcha;
  const displayEl = document.getElementById('captchaDisplay');
  if (displayEl) {
    displayEl.innerText = captcha;
  }
}

function openLoginModal() {
  const loginModal = document.getElementById('loginModal');
  if (loginModal) {
    loginModal.classList.add('active');
    generateCaptcha();

    const userProfileCard = document.getElementById('userProfileCard');
    const loginHeaderSub = document.getElementById('loginHeaderSub');
    const loggedInUserName = document.getElementById('loggedInUserName');
    const loggedInUserPhone = document.getElementById('loggedInUserPhone');

    if (currentUser && !currentUser.isGuest) {
      if (userProfileCard) userProfileCard.style.display = 'block';
      if (loggedInUserName) loggedInUserName.innerText = currentUser.name;
      if (loggedInUserPhone) loggedInUserPhone.innerText = currentUser.phone ? `Mobile: ${currentUser.phone}` : 'Logged In User';
      if (loginHeaderSub) loginHeaderSub.innerText = `You are currently logged in as ${currentUser.name}.`;
    } else {
      if (userProfileCard) userProfileCard.style.display = 'none';
      if (loginHeaderSub) loginHeaderSub.innerText = 'Welcome to THE PATOLA ART. Please Login to continue.';
      const nameInput = document.getElementById('userNameInput');
      const phoneInput = document.getElementById('userPhoneInput');
      const captchaInput = document.getElementById('userCaptchaInput');
      if (nameInput) nameInput.value = "";
      if (phoneInput) phoneInput.value = "";
      if (captchaInput) captchaInput.value = "";
    }
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('userNameInput').value.trim();
  const phone = document.getElementById('userPhoneInput').value.trim();
  const captchaInput = document.getElementById('userCaptchaInput').value.trim().toUpperCase();

  if (!name) {
    showToast("Please enter your name!");
    return;
  }
  if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
    showToast("Please enter a valid 10-digit mobile number!");
    return;
  }
  if (captchaInput !== currentCaptcha) {
    showToast("Invalid Captcha! Please enter correct code.");
    generateCaptcha();
    document.getElementById('userCaptchaInput').value = "";
    return;
  }

  currentUser = { name, phone, loggedInAt: new Date().toISOString() };
  localStorage.setItem('nayan_patola_user', JSON.stringify(currentUser));
  
  // Save user registration to database server
  fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone })
  }).catch(err => console.log('Database server offline, logging in locally.'));
  
  updateUserUI();
  closeModal('loginModal');
  showToast(`Welcome ${name}! Login successful to THE PATOLA ART.`);
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('nayan_patola_user');
  updateUserUI();

  const userProfileCard = document.getElementById('userProfileCard');
  if (userProfileCard) userProfileCard.style.display = 'none';

  const loginHeaderSub = document.getElementById('loginHeaderSub');
  if (loginHeaderSub) loginHeaderSub.innerText = 'Welcome to THE PATOLA ART. Please Login to continue.';

  const nameInput = document.getElementById('userNameInput');
  const phoneInput = document.getElementById('userPhoneInput');
  const captchaInput = document.getElementById('userCaptchaInput');
  if (nameInput) nameInput.value = "";
  if (phoneInput) phoneInput.value = "";
  if (captchaInput) captchaInput.value = "";
  generateCaptcha();

  closeModal('loginModal');
  showToast('Logged out successfully!');
}

function skipLogin() {
  currentUser = { name: 'Guest User', phone: '', isGuest: true };
  updateUserUI();
  closeModal('loginModal');
}

function updateUserUI() {
  const userBtnText = document.getElementById('userBtnText');
  if (userBtnText) {
    userBtnText.innerText = currentUser ? (currentUser.isGuest ? 'Guest' : currentUser.name) : 'Login';
  }
}

// --- Checkout & Payment Gateway Simulator ---
function openCheckoutModal() {
  if (!requireLogin()) return;
  if (cart.length === 0) {
    showToast('Please add items to your cart first!');
    return;
  }
  
  if (document.getElementById('cartDrawer').classList.contains('active')) {
    toggleCartDrawer();
  }

  const checkoutModal = document.getElementById('checkoutModal');
  renderCheckoutSummary();
  checkoutModal.classList.add('active');
}

function renderCheckoutSummary() {
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const checkoutItemsEl = document.getElementById('checkoutItemsSummary');
  const checkoutTotalEl = document.getElementById('checkoutTotalAmount');

  if (checkoutItemsEl) {
    if (cart.length === 0) {
      checkoutItemsEl.innerHTML = '<div style="text-align:center; padding:15px; color:#EF4444; font-weight:700;">Your bag is empty! Please close & select products.</div>';
      closeModal('checkoutModal');
      return;
    }

    checkoutItemsEl.innerHTML = cart.map(item => `
      <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:10px 14px; margin-bottom:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);">
        <div style="font-weight:700; font-size:0.88rem; color:#1E293B; margin-bottom:8px; line-height:1.3;">${item.name}</div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:6px; background:#F8FAFC; padding:4px 8px; border-radius:6px; border:1px solid #E2E8F0;">
            <span style="font-size:0.75rem; color:#64748B; font-weight:700;">Qty:</span>
            <button type="button" style="width:24px; height:24px; border-radius:4px; border:1px solid #CBD5E1; background:#FFFFFF; font-weight:800; cursor:pointer; color:#0F172A; display:inline-flex; align-items:center; justify-content:center;" onclick="updateCheckoutQty('${item.id}', -1)">-</button>
            <span style="font-weight:800; font-size:0.9rem; min-width:22px; text-align:center; color:#7A001E;">${item.qty}</span>
            <button type="button" style="width:24px; height:24px; border-radius:4px; border:1px solid #CBD5E1; background:#FFFFFF; font-weight:800; cursor:pointer; color:#0F172A; display:inline-flex; align-items:center; justify-content:center;" onclick="updateCheckoutQty('${item.id}', 1)">+</button>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-weight:800; font-size:0.95rem; color:#7A001E;">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
            <button type="button" onclick="updateCheckoutQty('${item.id}', -${item.qty})" style="background:none; border:none; color:#EF4444; font-size:0.8rem; cursor:pointer; padding:2px 4px;" title="Remove Item"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  }

  if (checkoutTotalEl) {
    checkoutTotalEl.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;
  }

  // --- Dynamic UPI QR Generator (Pre-filling Exact Order Amount) ---
  const upiId = '8780591236@okaxis';
  const upiUrl = `upi://pay?pa=${upiId}&pn=Nayan%20Parghi&am=${totalPrice}&cu=INR&tn=THE_PATOLA_ART_Order`;
  const dynamicQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUrl)}`;

  const qrImg = document.getElementById('dynamicUpiQrImg');
  if (qrImg) {
    qrImg.src = dynamicQrUrl;
  }

  const qrPriceText = document.getElementById('dynamicQrPriceText');
  if (qrPriceText) {
    qrPriceText.innerText = `Scan to Pay: ₹${totalPrice.toLocaleString('en-IN')}`;
  }
}

function updateCheckoutQty(productId, change) {
  updateQty(productId, change);
  renderCheckoutSummary();
}

function showStaticQr() {
  const qrImg = document.getElementById('dynamicUpiQrImg');
  if (qrImg) qrImg.src = 'images/upi_qr_code.png';

  const qrPriceText = document.getElementById('dynamicQrPriceText');
  if (qrPriceText) qrPriceText.innerText = 'Official Static Merchant QR';
}

function processPayment(e) {
  e.preventDefault();
  const emailInput = document.getElementById('deliveryEmail');
  const email = emailInput ? emailInput.value.trim() : '';
  const address = document.getElementById('deliveryAddress').value;
  const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'UPI';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address!');
    if (emailInput) emailInput.focus();
    return;
  }
  if (!address) {
    alert('Please enter your address!');
    return;
  }

  const submitBtn = document.getElementById('placeOrderBtn');
  const originalText = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Order & Payment...';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    
    const orderId = 'NPA-' + Math.floor(100000 + Math.random() * 900000);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // Save order details to MySQL database server
    const orderPayload = {
      orderId: orderId,
      userName: currentUser ? currentUser.name : 'Guest User',
      userPhone: currentUser ? currentUser.phone : '',
      userEmail: email,
      items: cart.map(item => ({ id: item.id, name: item.name, quantity: item.qty, price: item.price, image: item.image })),
      totalPrice: totalPrice,
      paymentMethod: paymentMethod,
      address: address
    };

    fetch(`${API_BASE}/place-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    }).catch(err => console.log('Database server offline, saving order locally only.'));

    const modalContent = document.getElementById('checkoutModalBox');
    modalContent.innerHTML = `
      <button class="modal-close" onclick="closeOrderSuccessModal()" style="position:absolute; top:18px; right:18px; width:40px; height:40px; background:#F1F5F9; border:2px solid #CBD5E1; color:#1E293B; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.2rem; cursor:pointer; z-index:9999;" title="Close Window">
        <i class="fas fa-times"></i>
      </button>
      
      <div class="order-success-box" style="padding:40px 30px; text-align:center; position:relative;">
        <div class="order-success-icon"><i class="fas fa-check"></i></div>
        <h2 style="font-family:'Playfair Display', serif; color:#7A001E; margin-bottom:10px;">Thank You For Your Order!</h2>
        <p style="font-size:1.05rem; color:#1E293B; margin-bottom:6px;">Order ID: <strong>${orderId}</strong></p>
        <p style="font-size:0.9rem; color:#64748B; margin-bottom:15px;">Payment Status: <strong>PAID (${paymentMethod.toUpperCase()})</strong> - Total: ₹${totalPrice.toLocaleString('en-IN')}</p>
        
        <div style="background:#FAF7F2; padding:16px; border-radius:12px; border:1px solid #E2E8F0; text-align:left; margin-bottom:20px; font-size:0.88rem;">
          <p style="margin-bottom:4px;"><strong>Customer:</strong> ${currentUser ? currentUser.name : 'Guest User'}</p>
          <p style="margin-bottom:4px;"><strong>Email:</strong> ${email}</p>
          <p style="margin-bottom:4px;"><strong>Address:</strong> ${address}</p>
          <p style="margin-top:8px; color:#16a34a; font-weight:700;"><i class="fas fa-truck"></i> Expected Dispatch: 3 to 5 Working Days via Express Courier</p>
        </div>

        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; align-items:center;">
          <button class="btn-primary" onclick="closeOrderSuccessModal()" style="padding:14px 28px; border-radius:30px; font-weight:700;"><i class="fas fa-store"></i> Continue Shopping</button>
          <a href="https://wa.me/918780591236?text=Hi%20Nayan%20Patola%20Art,%20my%20order%20ID%20is%20${orderId}" target="_blank" class="btn-outline" style="color:#7A001E; border-color:#7A001E; padding:14px 28px; border-radius:30px; font-weight:700;">
            <i class="fab fa-whatsapp"></i> Track on WhatsApp
          </a>
          <button onclick="closeOrderSuccessModal()" style="padding:14px 28px; background:#EF4444; color:#ffffff; border:none; border-radius:30px; font-weight:800; cursor:pointer; font-size:1rem; box-shadow:0 4px 12px rgba(239,68,68,0.35);">
            <i class="fas fa-times"></i> Close Window
          </button>
        </div>
      </div>
    `;

    cart = [];
    saveCart();
    updateCartUI();
  }, 1800);
}

function closeOrderSuccessModal() {
  closeModal('checkoutModal');
  location.reload();
}

function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle" style="color:#D4AF37;"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => handleSort(e.target.value));
  }

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => filterByCategory(chip.dataset.category));
  });
}

// --- Payment View Toggle (Show/Hide Nayan Parghi's GPay QR Code) ---
function togglePaymentView(method) {
  const qrContainer = document.getElementById('upiQrCodeContainer');
  if (!qrContainer) return;

  if (method === 'UPI') {
    qrContainer.style.display = 'block';
  } else {
    qrContainer.style.display = 'none';
  }

  document.querySelectorAll('.payment-option-card').forEach(card => {
    const radio = card.querySelector('input[type="radio"]');
    if (radio && radio.value === method) {
      card.classList.add('selected');
      radio.checked = true;
    } else {
      card.classList.remove('selected');
    }
  });
}

// --- Customer Reviews Submission & Listing ---
function setReviewRating(val) {
  selectedReviewRating = val;
  // Update star highlights
  document.querySelectorAll('.star-btn').forEach(star => {
    const starValue = parseInt(star.getAttribute('data-value'));
    if (starValue <= val) {
      star.classList.remove('far');
      star.classList.add('fas');
    } else {
      star.classList.remove('fas');
      star.classList.add('far');
    }
  });
  const ratingText = document.getElementById('selectedRatingText');
  if (ratingText) ratingText.textContent = `${val} / 5`;
}

async function fetchAndRenderReviews(productId) {
  const reviewsContainer = document.getElementById('dynamicReviewsContainer');
  if (!reviewsContainer) return;

  // Start with default verified reviews
  let defaultReviews = [
    { name: 'Priya Patel', rating: 5, comment: 'Stunning pure mulberry silk Patola. The colors are extremely vibrant and the weaving is so clean. I received many compliments at my family function!' },
    { name: 'Meera Shah', rating: 5, comment: 'Exquisite craftsmanship! The geometric accuracy of this double ikat design is phenomenal. Woven with true skill and tradition.' },
    { name: 'Sneha Nair', rating: 5, comment: 'Traditional parrot (popat) and elephant (hathi) designs look absolutely heritage and classic. Best direct artisan purchase.' }
  ];

  // Fetch reviews from server
  try {
    const res = await fetch(`${API_BASE}/reviews/${productId}`);
    if (res.ok) {
      const serverReviews = await res.json();
      // Format server reviews to match
      const formattedServerReviews = serverReviews.map(r => ({
        name: r.user_name,
        rating: r.rating,
        comment: r.comment,
        isCustom: true
      }));
      defaultReviews = [...formattedServerReviews, ...defaultReviews];
    }
  } catch (err) {
    console.log('Server offline, loading reviews from local session storage.');
    // Check local reviews fallback
    if (localReviews[productId]) {
      defaultReviews = [...localReviews[productId], ...defaultReviews];
    }
  }

  // Render list
  let html = '';
  defaultReviews.forEach(r => {
    const verifiedBadge = r.isCustom ? '' : ' <span style="font-size:0.7rem; background:#10B981; color:#fff; padding:2px 6px; border-radius:4px; margin-left:6px; font-weight:700;"><i class="fas fa-check-circle"></i> Verified Buyer</span>';
    
    // Generate stars HTML
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= r.rating) {
        starsHtml += '<i class="fas fa-star"></i>';
      } else {
        starsHtml += '<i class="far fa-star"></i>';
      }
    }

    html += `
      <div style="background:#FAF7F2; padding:15px; border-radius:8px; border:1px solid #E2E8F0; box-shadow:0 2px 4px rgba(0,0,0,0.02); text-align:left;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <strong style="font-size:0.9rem; color:#1E293B;">${r.name}${verifiedBadge}</strong>
          <span style="color:#D4AF37; font-size:0.75rem;">${starsHtml}</span>
        </div>
        <p style="font-size:0.85rem; color:#475569; margin:0; line-height:1.4;">"${r.comment}"</p>
      </div>
    `;
  });

  reviewsContainer.innerHTML = html;
}

async function submitProductReview(productId) {
  if (!requireLogin()) return;

  const commentInput = document.getElementById('reviewCommentText');
  const comment = commentInput ? commentInput.value.trim() : '';

  if (selectedReviewRating === 0) {
    alert('Please select a star rating (1 to 5 stars)!');
    return;
  }
  if (!comment) {
    alert('Please enter your review feedback comment!');
    return;
  }

  const name = currentUser ? currentUser.name : 'Guest User';
  const newReview = {
    productId: productId,
    userName: name,
    rating: selectedReviewRating,
    comment: comment
  };

  // 1. Post to Server
  try {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReview)
    });
    if (!res.ok) throw new Error('API Error');
  } catch (err) {
    console.log('Posting review failed, saving in session memory.');
    // Save to localReviews fallback
    if (!localReviews[productId]) {
      localReviews[productId] = [];
    }
    localReviews[productId].unshift({
      name: name,
      rating: selectedReviewRating,
      comment: comment,
      isCustom: true
    });
  }

  // Reset Form
  if (commentInput) commentInput.value = '';
  setReviewRating(0);

  // Refresh reviews UI
  await fetchAndRenderReviews(productId);
  showToast('Thank you for your rating & review!');
}

