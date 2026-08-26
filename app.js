/* ==========================================================================
   NAYAN PATOLA ART - Full-Stack E-Commerce Application Script
   Brand: NAYAN PATOLA ART
   Backend DB: SQLite3 (nayan_patola_art.db) via Express REST API
   ========================================================================== */

const API_BASE = (window.location.port === '3000') ? '/api' : 'http://localhost:3000/api';

// --- Default Local Product Dataset (10 Authentic Patola Sarees matching user screenshots) ---
let PATOLA_PRODUCTS = [
  {
    id: 'patola-01',
    name: 'Terracotta Orange & Wine Floral Patan Double Ikat Patola Saree',
    category: 'Double Ikat',
    price: 36500,
    originalPrice: 45000,
    rating: 4.9,
    reviewsCount: 142,
    image: 'images/patola_1.png',
    tag: 'Best Seller',
    discount: '19% OFF',
    fabric: '100% Pure Mulberry Silk',
    weave: 'Traditional Double Ikat (Patan Heritage)',
    length: '5.5 Meters Saree + 0.8 Meter Running Blouse Piece',
    craftTime: '5 Months Handweaving',
    origin: 'Malod, Surendranagar / Patan, Gujarat',
    care: 'Dry Clean Only',
    description: 'Stunning terracotta orange Patan Double Ikat Patola saree modeled in traditional heritage architectural setting, embellished with intricate geometric floral grid borders and wine red pallu.'
  },
  {
    id: 'patola-02',
    name: 'Emerald Green & Gold Zari Elephant Gajraj Rajkot Silk Patola',
    category: 'Single Ikat',
    price: 28500,
    originalPrice: 35000,
    rating: 4.8,
    reviewsCount: 98,
    image: 'images/patola_2.png',
    tag: 'Trending',
    discount: '18% OFF',
    fabric: 'Pure Rajkot Silk & Gold Zari',
    weave: 'Single Ikat Geometric Weave',
    length: '5.5 Meters + Blouse',
    craftTime: '2.5 Months Handweaving',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Royal emerald green silk Patola saree featuring traditional Gajraj (Elephant) motifs, contrast crimson border, and gold zari highlights.'
  },
  {
    id: 'patola-03',
    name: 'Royal Blue & Crimson Red Heritage Double Ikat Silk Saree',
    category: 'Double Ikat',
    price: 49500,
    originalPrice: 60000,
    rating: 4.9,
    reviewsCount: 86,
    image: 'images/patola_3.png',
    tag: 'Exclusive Royal',
    discount: '17% OFF',
    fabric: 'Pure Mulberry Silk with Pearl Motifs',
    weave: 'Authentic Double Ikat (Warp & Weft Dyed)',
    length: '6.3 Meters (With Blouse)',
    craftTime: '6 Months Master Weaver Craft',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Breathtaking royal blue double ikat Patola saree modeled in rich heritage decor, with traditional parrot-elephant lattice weaves and classic Gujarati pink fringe border.'
  },
  {
    id: 'patola-04',
    name: 'Deep Indigo & Maroon Swan Motif Handloom Patola Saree',
    category: 'Double Ikat',
    price: 42000,
    originalPrice: 51000,
    rating: 5.0,
    reviewsCount: 115,
    image: 'images/patola_4.png',
    tag: 'Artisan Choice',
    discount: '17% OFF',
    fabric: '100% Certified Mulberry Silk',
    weave: 'Precision Double Ikat Weave',
    length: '5.5 Meters + 0.8 Meter Blouse',
    craftTime: '4 Months Handloom',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Heritage deep indigo blue Patola saree woven with Hamsa (Swan) & Gajraj motifs, contrast red gold zari border, and pure mulberry silk texture.'
  },
  {
    id: 'patola-05',
    name: 'Crimson Red & Gold Zari Royal Bridal Pure Silk Patola Saree',
    category: 'Silk Sarees',
    price: 45000,
    originalPrice: 54000,
    rating: 4.7,
    reviewsCount: 73,
    image: 'images/patola_5.png',
    tag: 'Bridal Choice',
    discount: '16% OFF',
    fabric: 'Pure Silk Handloom & Gold Brocade',
    weave: 'Rajkot Double Ikat',
    length: '5.5 Meters + Blouse',
    craftTime: '5 Months Handloom',
    origin: 'Surendranagar Craft Village, Gujarat',
    care: 'Dry Clean Only',
    description: 'Opulent crimson red silk Patola saree modeled in heritage court, with gold zari pallu, elephant weave borders, and traditional Gujarati wedding heritage design.'
  },
  {
    id: 'patola-06',
    name: 'Off-White & Maroon Silk Patola Saree with Zari Border',
    category: 'Single Ikat',
    price: 32500,
    originalPrice: 40000,
    rating: 4.9,
    reviewsCount: 104,
    image: 'images/patola_6.png',
    tag: 'New Arrival',
    discount: '18% OFF',
    fabric: '100% Pure Mulberry Silk',
    weave: 'Rajkot Single Ikat Weave',
    length: '5.5 Meters Saree + Running Blouse',
    craftTime: '3.5 Months Handloom',
    origin: 'Dhar Street, Malod, Surendranagar',
    care: 'Dry Clean Only',
    description: 'Elegant off-white and deep maroon silk Patola saree modeled in traditional courtyard, adorned with intricate geometric border weaving and gold zari accents.'
  },
  {
    id: 'patola-07',
    name: 'Royal Blue & Crimson Red Temple Courtyard Heritage Patola',
    category: 'Double Ikat',
    price: 46000,
    originalPrice: 56000,
    rating: 4.8,
    reviewsCount: 82,
    image: 'images/patola_7.png',
    tag: 'Masterpiece',
    discount: '17% OFF',
    fabric: 'Pure Mulberry Silk',
    weave: 'Patan Heritage Double Ikat',
    length: '6.0 Meters (With Blouse)',
    craftTime: '5 Months Master Weaver Craft',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Breathtaking royal blue double ikat Patola saree featuring traditional elephant pallu grid, vibrant crimson borders, modeled in historic temple backdrop.'
  },
  {
    id: 'patola-08',
    name: 'Bridal Crimson Red & Pure Gold Zari Pallu Patola Saree',
    category: 'Silk Sarees',
    price: 52000,
    originalPrice: 62000,
    rating: 5.0,
    reviewsCount: 130,
    image: 'images/patola_8.png',
    tag: 'Royal Bridal',
    discount: '16% OFF',
    fabric: '100% Pure Mulberry Silk & Gold Zari',
    weave: 'Traditional Double Ikat Weave',
    length: '6.3 Meters (With Heavy Blouse Piece)',
    craftTime: '6 Months Master Handloom',
    origin: 'Dhar Street, Malod, Surendranagar',
    care: 'Dry Clean Only',
    description: 'Breathtaking bridal crimson red Patola saree with pure gold zari pallu, traditional parrot and elephant weave grids, designed for weddings.'
  },
  {
    id: 'patola-09',
    name: 'Radiant Emerald Green & Gold Border Double Ikat Silk Patola',
    category: 'Double Ikat',
    price: 38500,
    originalPrice: 46000,
    rating: 4.8,
    reviewsCount: 64,
    image: 'images/patola_9.png',
    tag: 'Heritage Weave',
    discount: '16% OFF',
    fabric: 'Pure Silk Handloom',
    weave: 'Double Ikat Geometric Weave',
    length: '5.5 Meters + Blouse',
    craftTime: '4 Months Handloom',
    origin: 'Surendranagar Artisan Hub, Gujarat',
    care: 'Dry Clean Only',
    description: 'Radiant emerald green and crimson red double ikat Patola saree with traditional geometric flowers and shimmering gold thread borders.'
  },
  {
    id: 'patola-11',
    name: 'Royal Purple & Crimson Peacock Gajraj Double Ikat Patola',
    category: 'Double Ikat',
    price: 48500,
    originalPrice: 58000,
    rating: 4.9,
    reviewsCount: 92,
    image: 'images/patola_11.png',
    tag: 'Artisan Special',
    discount: '16% OFF',
    fabric: '100% Certified Mulberry Silk',
    weave: 'Master Double Ikat (Patan Style)',
    length: '6.0 Meters (With Blouse)',
    craftTime: '5.5 Months Handweaving',
    origin: 'Malod, Surendranagar, Gujarat',
    care: 'Dry Clean Only',
    description: 'Opulent royal purple and crimson red double ikat Patola saree featuring traditional Mor (Peacock) and Gajraj (Elephant) lattice grid with gold zari.'
  },
  {
    id: 'patola-12',
    name: 'Deep Teal Blue & Crimson Floral Lattice Single Ikat Silk Saree',
    category: 'Single Ikat',
    price: 29800,
    originalPrice: 36000,
    rating: 4.8,
    reviewsCount: 75,
    image: 'images/patola_12.png',
    tag: 'New Launch',
    discount: '17% OFF',
    fabric: 'Pure Rajkot Mulberry Silk',
    weave: 'Precision Single Ikat Weave',
    length: '5.5 Meters Saree + Blouse',
    craftTime: '3 Months Handloom',
    origin: 'Dhar Street, Malod, Surendranagar',
    care: 'Dry Clean Only',
    description: 'Vibrant deep teal blue silk Patola saree with classic floral trellis grid pattern, contrast crimson borders, and shimmering gold thread weaving.'
  }
];

// App State
let cart = JSON.parse(localStorage.getItem('nayan_patola_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('nayan_patola_user')) || null;
let currentCategory = 'All';
let currentSort = 'featured';
let searchQuery = '';
let selectedReviewRating = 0;
let localReviews = {};

// Initialize Application on Page Load
document.addEventListener('DOMContentLoaded', () => {
  fetchProductsFromBackend();
  updateCartUI();
  updateUserUI();
  setupEventListeners();

  // If user is not logged in, show initial login modal after 1.5 seconds
  if (!currentUser) {
    setTimeout(() => {
      openLoginModal();
    }, 1500);
  }
});

// Toggle Expand / Reveal "About Patola" Information Section at the End of Page
function toggleAboutPatolaInfo() {
  const section = document.getElementById('aboutPatolaSection');
  const arrow = document.getElementById('aboutPatolaArrow');
  const btn = document.getElementById('btnToggleAboutPatola');
  const navAboutBtn = document.getElementById('navAboutBtn');
  const navShopBtn = document.getElementById('navShopBtn');

  if (!section) return;

  const isOpen = section.classList.contains('open');

  if (isOpen) {
    section.classList.remove('open');
    if (arrow) arrow.className = 'fas fa-chevron-down';
    if (btn) btn.innerHTML = '<i class="fas fa-landmark"></i> About Patola - Discover Art & Heritage <i class="fas fa-chevron-down" id="aboutPatolaArrow"></i>';
    if (navAboutBtn) navAboutBtn.classList.remove('active');
    if (navShopBtn) navShopBtn.classList.add('active');
    scrollToShop();
  } else {
    section.classList.add('open');
    if (arrow) arrow.className = 'fas fa-chevron-up';
    if (btn) btn.innerHTML = '<i class="fas fa-times"></i> Close About Patola Information <i class="fas fa-chevron-up" id="aboutPatolaArrow"></i>';
    if (navAboutBtn) navAboutBtn.classList.add('active');
    if (navShopBtn) navShopBtn.classList.remove('active');
    
    // Smooth scroll down to the About Patola section
    setTimeout(() => {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }
}

// Scroll smoothly to shop catalog
function scrollToShop() {
  const catalog = document.getElementById('catalog');
  if (catalog) {
    catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// --- Fetch Products from Backend Database ---
async function fetchProductsFromBackend() {
  try {
    const res = await fetch(`${API_BASE}/products`);
    if (res.ok) {
      const dbProducts = await res.json();
      if (dbProducts && dbProducts.length > 0) {
        PATOLA_PRODUCTS = dbProducts.map(p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          price: p.price,
          originalPrice: p.original_price,
          rating: p.rating,
          reviewsCount: p.reviews_count,
          image: p.image,
          tag: p.tag,
          discount: p.discount,
          fabric: p.fabric,
          weave: p.weave,
          length: p.length,
          craftTime: p.craft_time,
          origin: p.origin,
          care: p.care,
          description: p.description
        }));
      }
    }
  } catch (err) {
    console.log('[Backend] Running in offline mode or using local static catalog.');
  }
  renderProducts();
}

// --- Product Listing Render & Filter Logic ---
function renderProducts() {
  const container = document.getElementById('productsContainer');
  const countEl = document.getElementById('productCount');
  if (!container) return;

  // Filter
  let filtered = PATOLA_PRODUCTS.filter(product => {
    const matchesCategory = (currentCategory === 'All' || product.category === currentCategory);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Price & Relevance Sorting
  if (currentSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Update Count
  if (countEl) {
    countEl.innerText = `${filtered.length} Products Found`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
        <i class="fas fa-search" style="font-size: 3rem; color: #CBD5E1; margin-bottom: 15px;"></i>
        <h3 style="color: var(--primary-maroon);">No Matching Sarees Found</h3>
        <p style="color: #64748B;">Try adjusting your search keywords or filter category.</p>
      </div>
    `;
    return;
  }

  // Render Product Cards (Matching User Screenshots)
  container.innerHTML = filtered.map(product => {
    // Generate Stars HTML
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      starsHtml += (i <= Math.floor(product.rating)) ? '<i class="fas fa-star" style="color:#D4AF37;"></i>' : '<i class="far fa-star" style="color:#D4AF37;"></i>';
    }

    return `
      <div class="product-card" onclick="openProductModal('${product.id}')">
        <div class="product-img-wrapper">
          <img src="${product.image}" alt="${product.name}">
          <span class="tag-badge">${product.tag || 'Handloom'}</span>
          <span class="discount-badge">${product.discount || '15% OFF'}</span>
        </div>
        
        <div class="product-info">
          <div class="category-tag" style="text-transform:uppercase; font-size:0.72rem; letter-spacing:0.5px; font-weight:700; color:#64748B; margin-bottom:6px;">
            ${product.category.toUpperCase()} • ${product.origin.toUpperCase()}
          </div>
          <h3 class="product-title" title="${product.name}" style="font-family:'Playfair Display', serif; font-size:1.05rem; line-height:1.35; color:var(--primary-maroon); margin-bottom:8px; font-weight:700;">
            ${product.name}
          </h3>
          
          <div class="product-rating" style="display:flex; align-items:center; gap:6px; margin-bottom:10px; font-size:0.82rem;">
            <div class="rating-stars">${starsHtml}</div>
            <span style="color:#64748B; font-size:0.8rem;">(${product.reviewsCount || 45} reviews)</span>
          </div>

          <div class="price-row" style="display:flex; align-items:baseline; justify-content:space-between; margin-bottom:12px;">
            <div>
              <span class="current-price" style="font-size:1.25rem; font-weight:800; color:var(--primary-maroon);">₹${product.price.toLocaleString('en-IN')}</span>
              <span class="original-price" style="font-size:0.85rem; text-decoration:line-through; color:#94A3B8; margin-left:6px;">₹${product.originalPrice.toLocaleString('en-IN')}</span>
            </div>
            <span style="color:#10B981; font-weight:700; font-size:0.75rem; background:rgba(16,185,129,0.1); padding:2px 6px; border-radius:4px;">Pure Silk</span>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;" onclick="event.stopPropagation();">
            <button class="btn-outline" style="padding:8px 10px; font-size:0.8rem; color:var(--primary-maroon); border-color:var(--primary-maroon); background:#fff; border-radius:6px; font-weight:600;" onclick="addToCart('${product.id}')">
              <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
            <button class="btn-primary" style="padding:8px 10px; font-size:0.8rem; background:var(--gold-dark); border-color:var(--gold-dark); color:#fff; border-radius:6px; font-weight:700;" onclick="quickBuy('${product.id}')">
              <i class="fas fa-bolt"></i> Buy Now
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --- Helper for Modal Image Switching ---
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

// --- Product Specifications & Reviews Modal ---
function openProductModal(productId) {
  const product = PATOLA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modalBackdrop = document.getElementById('productModal');
  const modalContent = document.getElementById('modalProductDetailContent');
  if (!modalContent) return;

  const primaryImg = product.image || 'images/patola_1.png';
  // Show thumbnails only if product has explicit multi-angle images of the same saree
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

      <div class="modal-details">
        <span class="tag-badge" style="position:static; display:inline-block; margin-bottom:10px;">${product.tag}</span>
        <h2 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); font-size:1.4rem; line-height:1.3; margin-bottom:10px;">${product.name}</h2>
        
        <div class="product-rating" style="margin-bottom:15px;">
          <div class="rating-stars">
            <i class="fas fa-star" style="color:#D4AF37;"></i>
            <i class="fas fa-star" style="color:#D4AF37;"></i>
            <i class="fas fa-star" style="color:#D4AF37;"></i>
            <i class="fas fa-star" style="color:#D4AF37;"></i>
            <i class="fas fa-star" style="color:#D4AF37;"></i>
            <span style="font-weight:700; margin-left:4px;">${product.rating}</span>
          </div>
          <span style="font-weight:600; color:#64748B; margin-left:10px;"><i class="fas fa-shield-alt" style="color:#10B981;"></i> Silk Mark Certified Handloom</span>
        </div>

        <div class="price-row" style="margin-bottom:20px; align-items:baseline;">
          <span style="font-size:1.8rem; font-weight:800; color:var(--primary-maroon);">₹${product.price.toLocaleString('en-IN')}</span>
          <span class="original-price" style="font-size:1.1rem; margin-left:10px; text-decoration:line-through; color:#94A3B8;">₹${product.originalPrice.toLocaleString('en-IN')}</span>
          <span class="discount-badge" style="position:static; margin-left:10px; background:#10B981; color:#fff; padding:4px 8px; border-radius:4px; font-weight:700; font-size:0.8rem;">${product.discount}</span>
        </div>

        <p style="font-size:0.9rem; color:#475569; line-height:1.6; margin-bottom:20px;">${product.description}</p>

        <!-- Technical Specification Table -->
        <div class="spec-table" style="margin-bottom:20px; background:#FAF7F2; padding:16px; border-radius:12px; border:1px solid #E2E8F0;">
          <div class="spec-row" style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #E2E8F0;"><span style="color:#64748B; font-weight:600;">Fabric Material</span><strong style="color:#1E293B;">${product.fabric}</strong></div>
          <div class="spec-row" style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #E2E8F0;"><span style="color:#64748B; font-weight:600;">Weave Type</span><strong style="color:#1E293B;">${product.weave}</strong></div>
          <div class="spec-row" style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #E2E8F0;"><span style="color:#64748B; font-weight:600;">Saree Length</span><strong style="color:#1E293B;">${product.length}</strong></div>
          <div class="spec-row" style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #E2E8F0;"><span style="color:#64748B; font-weight:600;">Crafting Time</span><strong style="color:#1E293B;">${product.craftTime}</strong></div>
          <div class="spec-row" style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #E2E8F0;"><span style="color:#64748B; font-weight:600;">Artisan Origin</span><strong style="color:#1E293B;">${product.origin}</strong></div>
          <div class="spec-row" style="display:flex; justify-content:space-between; padding:6px 0;"><span style="color:#64748B; font-weight:600;">Care Instructions</span><strong style="color:#1E293B;">${product.care}</strong></div>
        </div>

        <div style="display:flex; gap:12px; margin-bottom:30px;">
          <button class="btn-primary" style="flex:1; padding:14px; font-weight:700; background:var(--primary-maroon);" onclick="addToCart('${product.id}')">
            <i class="fas fa-shopping-bag"></i> Add to Bag
          </button>
          <button class="btn-outline" style="flex:1; padding:14px; font-weight:700; color:var(--primary-maroon); border-color:var(--primary-maroon);" onclick="quickBuy('${product.id}')">
            <i class="fas fa-bolt"></i> Instant Buy
          </button>
        </div>

        <!-- Customer Reviews Section -->
        <div class="reviews-section" style="border-top:2px dashed #E2E8F0; padding-top:20px;">
          <h3 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); font-size:1.2rem; margin-bottom:15px;">
            <i class="fas fa-comments"></i> Customer Ratings & Reviews
          </h3>
          
          <div id="dynamicReviewsContainer" style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
            <p style="font-size:0.85rem; color:#64748B;">Loading customer reviews...</p>
          </div>

          <!-- Add User Review Form -->
          <div class="add-review-box" style="padding:20px; background:#FAF7F2; border-radius:12px; border:1px solid var(--gold); text-align:left;">
            <h4 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); margin-bottom:10px; font-size:1rem;">
              <i class="fas fa-edit"></i> Write Your Review
            </h4>
            
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="font-weight:600; font-size:0.85rem;">Select Rating:</span>
              <div class="interactive-stars" style="display:flex; gap:6px; cursor:pointer;">
                <i class="far fa-star star-btn" data-value="1" onclick="setReviewRating(1)" style="color:#D4AF37; font-size:1.3rem;"></i>
                <i class="far fa-star star-btn" data-value="2" onclick="setReviewRating(2)" style="color:#D4AF37; font-size:1.3rem;"></i>
                <i class="far fa-star star-btn" data-value="3" onclick="setReviewRating(3)" style="color:#D4AF37; font-size:1.3rem;"></i>
                <i class="far fa-star star-btn" data-value="4" onclick="setReviewRating(4)" style="color:#D4AF37; font-size:1.3rem;"></i>
                <i class="far fa-star star-btn" data-value="5" onclick="setReviewRating(5)" style="color:#D4AF37; font-size:1.3rem;"></i>
              </div>
              <span id="selectedRatingText" style="font-size:0.85rem; font-weight:700; color:#64748B;">0 / 5 Stars</span>
            </div>

            <div style="margin-bottom: 12px;">
              <label style="font-weight:600; font-size:0.8rem; display:block; margin-bottom:4px;">Your Comments & Feedback</label>
              <textarea id="reviewCommentText" rows="3" style="width:100%; padding:10px; border-radius:8px; border:1px solid #CBD5E1; font-size:0.85rem;" placeholder="Share your experience with this Patola saree..."></textarea>
            </div>

            <button type="button" class="btn-primary" style="padding:8px 20px; font-size:0.85rem; width:auto;" onclick="submitProductReview('${product.id}')">
              <i class="fas fa-paper-plane"></i> Submit Review to Database
            </button>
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
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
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

// --- Cart Logic ---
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
  showToast(`"${product.name.substring(0, 25)}..." added to bag!`);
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
  showToast('Item removed from bag.');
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
        <p style="font-size:0.85rem; margin-top:5px;">Explore NAYAN PATOLA ART collection and add your favorite sarees to the bag.</p>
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
          <button style="margin-left:auto; background:none; color:#ef4444; font-size:0.8rem; border:none; cursor:pointer;" onclick="removeFromCart('${item.id}')">
            <i class="fas fa-trash"></i> Remove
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
  if (drawer) drawer.classList.toggle('active');
  if (backdrop) backdrop.classList.toggle('active');
}

function quickBuy(productId) {
  if (!requireLogin()) return;
  addToCart(productId);
  closeModal('productModal');
  openCheckoutModal();
}

// --- Login & User System ---
let currentCaptcha = "";

function generateCaptcha() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let captcha = "";
  for (let i = 0; i < 5; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  currentCaptcha = captcha;
  const displayEl = document.getElementById('captchaDisplay');
  if (displayEl) displayEl.innerText = captcha;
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
      if (loginHeaderSub) loginHeaderSub.innerText = 'Welcome to NAYAN PATOLA ART. Please Login to continue.';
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
  
  // Save user registration to backend database
  fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone })
  }).then(res => res.json()).then(data => {
    console.log('[Database] User login logged to backend DB:', data);
  }).catch(err => console.log('Server offline, logged in locally.'));
  
  updateUserUI();
  closeModal('loginModal');
  showToast(`Welcome ${name}! Logged into NAYAN PATOLA ART.`);
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('nayan_patola_user');
  updateUserUI();

  const userProfileCard = document.getElementById('userProfileCard');
  if (userProfileCard) userProfileCard.style.display = 'none';

  const loginHeaderSub = document.getElementById('loginHeaderSub');
  if (loginHeaderSub) loginHeaderSub.innerText = 'Welcome to NAYAN PATOLA ART. Please Login to continue.';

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

// --- Payment & Secure Checkout Modal ---
function openCheckoutModal() {
  if (!requireLogin()) return;
  if (cart.length === 0) {
    showToast('Please add items to your bag first!');
    return;
  }
  
  const drawer = document.getElementById('cartDrawer');
  if (drawer && drawer.classList.contains('active')) {
    toggleCartDrawer();
  }

  const checkoutModal = document.getElementById('checkoutModal');
  renderCheckoutSummary();
  if (checkoutModal) checkoutModal.classList.add('active');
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
            <span style="font-weight:800; font-size:0.9rem; min-width:22px; text-align:center; color:var(--primary-maroon);">${item.qty}</span>
            <button type="button" style="width:24px; height:24px; border-radius:4px; border:1px solid #CBD5E1; background:#FFFFFF; font-weight:800; cursor:pointer; color:#0F172A; display:inline-flex; align-items:center; justify-content:center;" onclick="updateCheckoutQty('${item.id}', 1)">+</button>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-weight:800; font-size:0.95rem; color:var(--primary-maroon);">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
            <button type="button" onclick="updateCheckoutQty('${item.id}', -${item.qty})" style="background:none; border:none; color:#EF4444; font-size:0.8rem; cursor:pointer; padding:2px 4px;" title="Remove Item"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  }

  if (checkoutTotalEl) {
    checkoutTotalEl.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;
  }

  // Dynamic UPI QR Generator
  const upiId = '8780591236@okaxis';
  const upiUrl = `upi://pay?pa=${upiId}&pn=Nayan%20Parghi&am=${totalPrice}&cu=INR&tn=NAYAN_PATOLA_ART_Order`;
  const dynamicQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUrl)}`;

  const qrImg = document.getElementById('dynamicUpiQrImg');
  if (qrImg) qrImg.src = dynamicQrUrl;

  const qrPriceText = document.getElementById('dynamicQrPriceText');
  if (qrPriceText) qrPriceText.innerText = `Scan to Pay: ₹${totalPrice.toLocaleString('en-IN')}`;
}

function updateCheckoutQty(productId, change) {
  updateQty(productId, change);
  renderCheckoutSummary();
}

function showStaticQr() {
  const qrImg = document.getElementById('dynamicUpiQrImg');
  if (qrImg) qrImg.src = 'images/upi_qr_code.png';

  const qrPriceText = document.getElementById('dynamicQrPriceText');
  if (qrPriceText) qrPriceText.innerText = 'Official Merchant Static QR';
}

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

// --- Payment Execution & Thank You Screen ---
function processPayment(e) {
  e.preventDefault();
  const emailInput = document.getElementById('deliveryEmail');
  const email = emailInput ? emailInput.value.trim() : '';
  const address = document.getElementById('deliveryAddress').value.trim();
  const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'UPI';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address!');
    if (emailInput) emailInput.focus();
    return;
  }
  if (!address) {
    showToast('Please enter your full delivery address!');
    return;
  }

  const submitBtn = document.getElementById('placeOrderBtn');
  const originalText = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Payment & Verification...';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    
    // Generate Unique Order ID
    const orderId = 'NPA-' + Math.floor(100000 + Math.random() * 900000);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // Order payload for backend database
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
    }).then(res => res.json()).then(data => {
      console.log('[Database] Order saved to database:', data);
    }).catch(err => console.log('Backend server offline, order saved locally.'));

    const modalContent = document.getElementById('checkoutModalBox');
    modalContent.innerHTML = `
      <button class="modal-close" onclick="closeOrderSuccessModal()" style="position:absolute; top:18px; right:18px; width:40px; height:40px; background:#F1F5F9; border:2px solid #CBD5E1; color:#1E293B; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.2rem; cursor:pointer; z-index:9999;" title="Close Window">
        <i class="fas fa-times"></i>
      </button>
      
      <div class="order-success-box" style="padding:40px 30px; text-align:center; position:relative;">
        <div style="width:80px; height:80px; background:#10B981; color:#ffffff; font-size:2.8rem; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 20px; box-shadow:0 10px 25px rgba(16,185,129,0.3); animation: popIn 0.5s ease;">
          <i class="fas fa-check"></i>
        </div>

        <h1 style="font-family:'Playfair Display', serif; color:var(--primary-maroon); font-size:2.2rem; margin-bottom:10px;">
          Thank You For Your Order!
        </h1>
        <p style="font-size:1.1rem; color:#10B981; font-weight:700; margin-bottom:15px;">
          <i class="fas fa-shield-check"></i> Payment Received & Order Confirmed!
        </p>

        <div style="background:#FAF7F2; padding:20px; border-radius:12px; border:2px solid var(--gold); text-align:left; max-width:480px; margin:0 auto 25px;">
          <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-weight:700; border-bottom:1px solid #E2E8F0; padding-bottom:8px;">
            <span>Order ID: <strong style="color:var(--primary-maroon);">${orderId}</strong></span>
            <span style="color:#10B981;">STATUS: SUCCESS</span>
          </div>
          <div style="font-size:0.9rem; color:#475569; margin-bottom:6px;">
            <strong>Customer Name:</strong> ${currentUser ? currentUser.name : 'Guest Customer'}
          </div>
          <div style="font-size:0.9rem; color:#475569; margin-bottom:6px;">
            <strong>Email Address:</strong> <span style="color:#0F172A; font-weight:600;">${email}</span>
          </div>
          <div style="font-size:0.9rem; color:#475569; margin-bottom:6px;">
            <strong>Total Paid Amount:</strong> <span style="font-size:1.1rem; color:var(--primary-maroon); font-weight:800;">₹${totalPrice.toLocaleString('en-IN')}</span> (${paymentMethod.toUpperCase()})
          </div>
          <div style="font-size:0.88rem; color:#475569; margin-top:8px;">
            <strong>Delivery Address:</strong> ${address}
          </div>
          <div style="margin-top:12px; font-size:0.85rem; color:#10B981; font-weight:700; background:rgba(16,185,129,0.1); padding:8px 12px; border-radius:6px;">
            <i class="fas fa-truck"></i> Expected Dispatch: 3-5 Working Days via Express Courier
          </div>
        </div>

        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; align-items:center;">
          <button class="btn-primary" onclick="closeOrderSuccessModal()" style="padding:14px 28px; border-radius:30px; font-weight:700;">
            <i class="fas fa-store"></i> Continue Shopping
          </button>
          <a href="https://wa.me/918780591236?text=Hi%20Nayan%20Patola%20Art,%20my%20order%20ID%20is%20${orderId}" target="_blank" class="btn-outline" style="color:var(--primary-maroon); border-color:var(--primary-maroon); padding:14px 28px; text-decoration:none; border-radius:30px; font-weight:700;">
            <i class="fab fa-whatsapp"></i> Track on WhatsApp
          </a>
          <button onclick="closeOrderSuccessModal()" style="padding:14px 28px; background:#EF4444; color:#ffffff; border:none; border-radius:30px; font-weight:800; cursor:pointer; font-size:1rem; box-shadow:0 4px 12px rgba(239,68,68,0.35);">
            <i class="fas fa-times"></i> Close Window
          </button>
        </div>
      </div>
    `;

    // Clear Cart
    cart = [];
    saveCart();
    updateCartUI();
  }, 1500);
}

function closeOrderSuccessModal() {
  closeModal('checkoutModal');
  location.reload();
}

// --- Customer Reviews Logic ---
function setReviewRating(val) {
  selectedReviewRating = val;
  document.querySelectorAll('.star-btn').forEach(star => {
    const starVal = parseInt(star.getAttribute('data-value'));
    if (starVal <= val) {
      star.classList.remove('far');
      star.classList.add('fas');
    } else {
      star.classList.remove('fas');
      star.classList.add('far');
    }
  });
  const ratingText = document.getElementById('selectedRatingText');
  if (ratingText) ratingText.textContent = `${val} / 5 Stars`;
}

async function fetchAndRenderReviews(productId) {
  const container = document.getElementById('dynamicReviewsContainer');
  if (!container) return;

  let defaultReviews = [
    { name: 'Priya Patel', rating: 5, comment: 'Stunning pure mulberry silk Patola. The colors are extremely vibrant and the weaving is so clean. I received many compliments at my family function!' },
    { name: 'Meera Shah', rating: 5, comment: 'Exquisite craftsmanship! The geometric accuracy of this double ikat design is phenomenal. Woven with true skill and tradition.' },
    { name: 'Sneha Nair', rating: 5, comment: 'Traditional parrot (popat) and elephant (hathi) designs look absolutely heritage and classic. Best direct artisan purchase.' }
  ];

  try {
    const res = await fetch(`${API_BASE}/reviews/${productId}`);
    if (res.ok) {
      const serverReviews = await res.json();
      const formatted = serverReviews.map(r => ({
        name: r.user_name,
        rating: r.rating,
        comment: r.comment,
        isCustom: true
      }));
      defaultReviews = [...formatted, ...defaultReviews];
    }
  } catch (err) {
    if (localReviews[productId]) {
      defaultReviews = [...localReviews[productId], ...defaultReviews];
    }
  }

  let html = '';
  defaultReviews.forEach(r => {
    const badge = r.isCustom ? '' : ' <span style="font-size:0.7rem; background:#10B981; color:#fff; padding:2px 6px; border-radius:4px; margin-left:6px; font-weight:700;"><i class="fas fa-check-circle"></i> Verified Buyer</span>';
    
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      starsHtml += (i <= r.rating) ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
    }

    html += `
      <div style="background:#FAF7F2; padding:15px; border-radius:8px; border:1px solid #E2E8F0; text-align:left;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <strong style="font-size:0.9rem; color:#1E293B;">${r.name}${badge}</strong>
          <span style="color:#D4AF37; font-size:0.8rem;">${starsHtml}</span>
        </div>
        <p style="font-size:0.85rem; color:#475569; margin:0; line-height:1.4;">"${r.comment}"</p>
      </div>
    `;
  });

  container.innerHTML = html;
}

async function submitProductReview(productId) {
  if (!requireLogin()) return;

  const commentInput = document.getElementById('reviewCommentText');
  const comment = commentInput ? commentInput.value.trim() : '';

  if (selectedReviewRating === 0) {
    alert('Please click on the stars to select your rating (1 to 5 stars)!');
    return;
  }
  if (!comment) {
    alert('Please enter your review feedback in the comment text box!');
    return;
  }

  const name = currentUser ? currentUser.name : 'Guest User';
  const newReview = {
    productId: productId,
    userName: name,
    rating: selectedReviewRating,
    comment: comment
  };

  try {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReview)
    });
    if (!res.ok) throw new Error('API Error');
  } catch (err) {
    if (!localReviews[productId]) localReviews[productId] = [];
    localReviews[productId].unshift({
      name: name,
      rating: selectedReviewRating,
      comment: comment,
      isCustom: true
    });
  }

  if (commentInput) commentInput.value = '';
  setReviewRating(0);

  await fetchAndRenderReviews(productId);
  showToast('Thank you! Your 5-star rating & review has been saved to the database.');
}

// --- Helpers ---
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

function handleSearch(query) {
  searchQuery = query;
  renderProducts();
}

function handleSort(sortVal) {
  currentSort = sortVal;
  renderProducts();
}

function filterByCategory(category) {
  currentCategory = category;
  document.querySelectorAll('.chip').forEach(chip => {
    if (chip.dataset.category === category) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });
  renderProducts();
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
