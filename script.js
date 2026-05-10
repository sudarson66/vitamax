console.log('Script loaded successfully');
const products = [
  { id:1, name:'Ashwagandha Plus Capsules', cat:'ayurvedic', badge:'Best Seller', badgeType:'', price:449, oldPrice:599, rating:4.9, reviews:2341, desc:'Premium KSM-66 ashwagandha for stress relief & energy boost.', img:'https://picsum.photos/400/300?random=1', details:'Ashwagandha Plus combines the finest KSM-66 ashwagandha extract with natural adaptogens for maximum stress relief and vitality. Each capsule contains 600mg of pure ashwagandha root extract, standardized to 5% withanolides. Clinically proven to reduce cortisol levels and improve sleep quality.' },
  { id:2, name:'Triphala Churna', cat:'ayurvedic', badge:'Best Seller', badgeType:'', price:149, oldPrice:199, rating:4.7, reviews:2210, desc:'Classical Ayurvedic formula for digestion, detox and gut health.', img:'https://picsum.photos/400/300?random=2', details:'Authentic Triphala Churna made from equal parts of Amalaki (Amla), Bibhitaki, and Haritaki fruits. This traditional Ayurvedic formulation supports digestive health, detoxification, and overall wellness. Gentle and effective daily tonic.' },
  { id:3, name:'Giloy Stem Powder', cat:'ayurvedic', badge:'Best Seller', badgeType:'', price:249, oldPrice:299, rating:4.8, reviews:1456, desc:' Guduchi powder for immunity and fever management.', img:'https://picsum.photos/400/300?random=3', details:'Pure Giloy (Tinospora cordifolia) Stem Powder, the queen of Ayurvedic herbs. Rich in alkaloids and glycosides. Supports immune function, fever management, and overall vitality. Traditional remedy for chronic conditions.' },
  { id:4, name:'Amla Powder', cat:'ayurvedic', badge:'Organic', badgeType:'organic', price:169, oldPrice:209, rating:4.9, reviews:2034, desc:'Vitamin C rich amla powder for immunity and digestion.', img:'https://picsum.photos/400/300?random=4', details:'Organic Amla (Indian Gooseberry) Powder, one of the richest natural sources of vitamin C. Contains 20 times more vitamin C than oranges. Supports immunity, digestion, hair health, and antioxidant protection.' },
  { id:5, name:'Brahmi Powder', cat:'ayurvedic', badge:'Organic', badgeType:'organic', price:299, oldPrice:379, rating:4.7, reviews:987, desc:'Bacopa monnieri for memory enhancement and cognitive function.', img:'https://picsum.photos/400/300?random=5', details:'Premium Brahmi (Bacopa monnieri) Powder, the traditional brain tonic. Clinically proven to enhance memory and cognitive function. Supports learning, concentration, and nervous system health.' },
  { id:6, name:'Shatavari Root Powder', cat:'ayurvedic', badge:'Organic', badgeType:'organic', price:349, oldPrice:449, rating:4.8, reviews:876, desc:'Female tonic for hormonal balance and reproductive health.', img:'https://picsum.photos/400/300?random=6', details:'Organic Shatavari Root Powder, the queen of herbs for women. Supports hormonal balance, reproductive health, and lactation. Rich in phytoestrogens and saponins for comprehensive female wellness.' },
  { id:7, name:'Punarnava Powder', cat:'ayurvedic', badge:'New', badgeType:'', price:279, oldPrice:349, rating:4.6, reviews:654, desc:'Natural diuretic for kidney health and edema management.', img:'https://picsum.photos/400/300?random=7', details:'Premium Punarnava (Boerhavia diffusa) Root Powder, known as the rejuvenator of kidneys. Supports urinary health, reduces edema, and promotes detoxification. Traditional Ayurvedic remedy for water retention.' },
  { id:8, name:'Gokshura Powder', cat:'ayurvedic', badge:'Organic', badgeType:'organic', price:229, oldPrice:289, rating:4.7, reviews:543, desc:'Tribulus terrestris for male vitality and urinary health.', img:'https://picsum.photos/400/300?random=8', details:'Organic Gokshura (Tribulus terrestris) Powder, the traditional male tonic. Supports prostate health, urinary function, and male reproductive wellness. Contains natural saponins for vitality and strength.' },
  { id:9, name:'Vitamin D3 + K2 Drops', cat:'vitamins', badge:'Organic', badgeType:'organic', price:349, oldPrice:499, rating:4.8, reviews:1876, desc:'Highly bioavailable D3 & K2 combo for bone and immune health.', img:'https://picsum.photos/400/300?random=9', details:'Our Vitamin D3 + K2 drops provide 1000 IU of vitamin D3 and 45mcg of vitamin K2 per serving in a convenient liquid form. Sourced from organic lanolin and fermented natto, this combination ensures optimal calcium utilization and bone health.' },
  { id:10, name:'Vitamin C + Zinc Tablets', cat:'vitamins', badge:'New', badgeType:'', price:299, oldPrice:399, rating:4.8, reviews:1122, desc:'High potency 1000mg Vitamin C with zinc for strong immunity.', img:'https://picsum.photos/400/300?random=10', details:'Vitamin C + Zinc Tablets provide 1000mg of pure ascorbic acid with 15mg of zinc per serving. Enhanced with bioflavonoids for better absorption. Supports immune function, collagen production, and antioxidant protection.' },
  { id:11, name:'Multivitamin Complex', cat:'vitamins', badge:'Best Seller', badgeType:'', price:499, oldPrice:649, rating:4.8, reviews:1678, desc:'Complete daily multivitamin with 23 essential vitamins and minerals.', img:'https://picsum.photos/400/300?random=11', details:'Our comprehensive Multivitamin Complex provides 23 essential vitamins and minerals in one daily tablet. Includes Vitamin A, B-complex, C, D, E, K, and key minerals like Iron, Calcium, and Magnesium for complete nutritional support.' },
  { id:12, name:'B-Complex Tablets', cat:'vitamins', badge:'Organic', badgeType:'organic', price:349, oldPrice:449, rating:4.7, reviews:892, desc:'Complete B-vitamin complex for energy and nervous system health.', img:'https://picsum.photos/400/300?random=12', details:'Advanced B-Complex Tablets with all 8 essential B vitamins in optimal ratios. Supports energy production, nervous system health, and mental clarity. Includes methylated forms for maximum bioavailability.' },
  { id:13, name:'Omega-3 Fish Oil', cat:'vitamins', badge:'New', badgeType:'', price:599, oldPrice:799, rating:4.6, reviews:756, desc:'High potency EPA & DHA for heart and brain health.', img:'https://picsum.photos/400/300?random=13', details:'Premium Omega-3 Fish Oil Softgels with 1000mg EPA+DHA per serving. Sourced from wild-caught fish, molecularly distilled for purity. Supports cardiovascular health, cognitive function, and joint mobility.' },
  { id:14, name:'Vitamin E Capsules', cat:'vitamins', badge:'Organic', badgeType:'organic', price:279, oldPrice:349, rating:4.7, reviews:623, desc:'Natural vitamin E for antioxidant protection and skin health.', img:'https://picsum.photos/400/300?random=14', details:'Natural Vitamin E Capsules with mixed tocopherols from organic sources. Powerful antioxidant that protects cells from oxidative damage. Supports skin health, immune function, and cardiovascular wellness.' },
  { id:15, name:'Immunity Shield Pack', cat:'immunity', badge:'New', badgeType:'', price:699, oldPrice:899, rating:4.7, reviews:984, desc:'Complete immunity formula with Amla, Giloy & Tulsi extract.', img:'https://picsum.photos/400/300?random=15', details:'Immunity Shield Pack contains a synergistic blend of Amla (Indian Gooseberry), Giloy (Tinospora cordifolia), and Holy Basil (Tulsi) extracts. Each ingredient is standardized for maximum potency, providing comprehensive immune support during seasonal changes.' },
  { id:16, name:'Elderberry Syrup', cat:'immunity', badge:'Organic', badgeType:'organic', price:399, oldPrice:499, rating:4.8, reviews:1123, desc:'Natural elderberry extract for immune support and antioxidant protection.', img:'https://picsum.photos/400/300?random=16', details:'Organic Elderberry Syrup made from wildcrafted elderberries. Rich in anthocyanins and antioxidants. Supports immune function, respiratory health, and provides natural antiviral properties. Perfect for seasonal wellness.' },
  { id:17, name:'Echinacea Capsules', cat:'immunity', badge:'New', badgeType:'', price:329, oldPrice:419, rating:4.6, reviews:567, desc:'Purple coneflower extract for immune system stimulation.', img:'https://picsum.photos/400/300?random=17', details:'Premium Echinacea Capsules with standardized echinacea purpurea extract. Supports immune system response and respiratory health. Traditional herbal remedy used for centuries to promote wellness and vitality.' },
  { id:18, name:'Astragalus Root Powder', cat:'immunity', badge:'Organic', badgeType:'organic', price:349, oldPrice:449, rating:4.7, reviews:678, desc:'Adaptogenic herb for immune modulation and energy support.', img:'https://picsum.photos/400/300?random=18', details:'Organic Astragalus Root Powder, the king of adaptogenic herbs. Supports immune function, increases vitality, and promotes overall wellness. Used in traditional Chinese medicine for immune modulation and longevity.' },
  { id:19, name:'Turmeric Golden Milk Mix', cat:'nutrition', badge:'Organic', badgeType:'organic', price:279, oldPrice:349, rating:4.9, reviews:3102, desc:'Curcumin-rich golden latte mix with black pepper for max absorption.', img:'https://picsum.photos/400/300?random=19', details:'Our organic Turmeric Golden Milk Mix combines premium curcumin extract with traditional warming spices. Enhanced with black pepper extract (piperine) for 2000% better absorption. Perfect for anti-inflammatory support and antioxidant protection.' },
  { id:20, name:'Moringa Leaf Powder', cat:'nutrition', badge:'Organic', badgeType:'organic', price:199, oldPrice:249, rating:4.8, reviews:1543, desc:'100% pure moringa powder — the ultimate superfood for daily nutrition.', img:'https://picsum.photos/400/300?random=20', details:'Premium organic Moringa Leaf Powder from sustainably grown Moringa oleifera trees. Rich in vitamins A, C, and minerals. Contains all 9 essential amino acids and powerful antioxidants. Perfect for smoothies, teas, or cooking.' },
  { id:21, name:'Chia Seeds', cat:'nutrition', badge:'Organic', badgeType:'organic', price:249, oldPrice:299, rating:4.7, reviews:892, desc:'Omega-3 rich chia seeds for nutrition and digestive health.', img:'https://picsum.photos/400/300?random=21', details:'Organic Chia Seeds packed with omega-3 fatty acids, fiber, and protein. Supports digestive health, provides sustained energy, and promotes heart health. Perfect for puddings, smoothies, or baking.' },
  { id:22, name:'Quinoa Flakes', cat:'nutrition', badge:'Organic', badgeType:'organic', price:179, oldPrice:229, rating:4.8, reviews:756, desc:'Gluten-free super grain for complete protein and nutrition.', img:'https://picsum.photos/400/300?random=22', details:'Organic Quinoa Flakes, a complete protein source with all essential amino acids. Rich in fiber, minerals, and antioxidants. Supports digestive health, provides sustained energy, and promotes overall wellness.' },
  { id:23, name:'Neem Leaf Powder', cat:'leaves', badge:'Organic', badgeType:'organic', price:179, oldPrice:229, rating:4.7, reviews:892, desc:'Pure neem leaf powder for skin health and detoxification.', img:'https://picsum.photos/400/300?random=23', details:'Organic Neem Leaf Powder from fresh neem leaves, dried and ground to preserve maximum potency. Rich in azadirachtin and limonoids. Supports skin health, blood purification, and natural detoxification. Traditional Ayurvedic remedy.' },
  { id:24, name:'Omam (Ajwain) Powder', cat:'leaves', badge:'Organic', badgeType:'organic', price:149, oldPrice:189, rating:4.6, reviews:654, desc:'Digestive stimulant with thymol for gut health and immunity.', img:'https://picsum.photos/400/300?random=24', details:'Premium Omam (Ajwain) Powder made from high-quality carom seeds. Contains thymol, a powerful antimicrobial compound. Excellent for digestion, respiratory health, and as a natural preservative in cooking.' },
  { id:25, name:'Karuvaipillai (Curry Leaf) Powder', cat:'leaves', badge:'Organic', badgeType:'organic', price:129, oldPrice:159, rating:4.8, reviews:723, desc:'Antioxidant-rich curry leaf powder for hair and metabolic health.', img:'https://picsum.photos/400/300?random=25', details:'Organic Karuvaipillai Powder from fresh curry leaves, rich in antioxidants and essential oils. Supports hair health, thyroid function, and metabolic wellness. Traditional South Indian spice with modern health benefits.' },
  { id:26, name:'Tulsi Holy Basil Powder', cat:'leaves', badge:'Organic', badgeType:'organic', price:199, oldPrice:249, rating:4.9, reviews:1187, desc:'Adaptogenic herb for stress relief and immune support.', img:'https://picsum.photos/400/300?random=26', details:'Holy Basil (Tulsi) Powder from Krishna Tulsi variety, known for its adaptogenic properties. Contains eugenol and other beneficial compounds. Supports stress management, immune function, and respiratory health.' },
  { id:27, name:'Spirulina Tablets', cat:'health', badge:'New', badgeType:'', price:399, oldPrice:499, rating:4.6, reviews:543, desc:'Blue-green algae superfood for protein and nutrient density.', img:'https://picsum.photos/400/300?random=27', details:'Premium Spirulina Tablets from organic spirulina powder. 60% complete protein with all essential amino acids. Rich in vitamins, minerals, and antioxidants. Supports detoxification, energy, and immune function.' },
  { id:28, name:'Wheatgrass Powder', cat:'health', badge:'Organic', badgeType:'organic', price:279, oldPrice:349, rating:4.7, reviews:678, desc:'Chlorophyll-rich powder for detoxification and alkalinity.', img:'https://picsum.photos/400/300?random=28', details:'Organic Wheatgrass Powder from young wheatgrass shoots. Contains 70% chlorophyll for blood purification and detoxification. Supports alkalinity, digestion, and provides concentrated nutrition.' },
  { id:29, name:'Probiotic Capsules', cat:'health', badge:'Best Seller', badgeType:'', price:499, oldPrice:649, rating:4.8, reviews:1234, desc:'Multi-strain probiotics for gut health and immunity.', img:'https://picsum.photos/400/300?random=29', details:'Advanced Probiotic Capsules with 10 billion CFUs of 5 clinically studied strains. Supports gut microbiome diversity, digestion, and immune function. Shelf-stable with no refrigeration required.' },
  { id:30, name:'Collagen Peptides', cat:'health', badge:'New', badgeType:'', price:599, oldPrice:799, rating:4.9, reviews:756, desc:'Hydrolyzed collagen for skin, hair, and joint health.', img:'https://picsum.photos/400/300?random=30', details:'Premium Collagen Peptides from grass-fed bovine sources. Contains Types 1 & 3 collagen for comprehensive support. Clinically shown to improve skin elasticity, reduce joint pain, and support hair growth.' },
  { id:31, name:'Hair Growth Serum', cat:'skin', badge:'Sale', badgeType:'sale', price:399, oldPrice:599, rating:4.6, reviews:756, desc:'Bhringraj & Brahmi enriched serum for faster, thicker hair growth.', img:'https://picsum.photos/400/300?random=31', details:'Hair Growth Serum features a potent blend of Bhringraj oil, Brahmi extract, and Amla for comprehensive hair nourishment. Clinically tested formula that promotes hair follicle health and reduces hair fall by up to 40%.' },
  { id:32, name:'Aloe Vera Gel', cat:'skin', badge:'Organic', badgeType:'organic', price:249, oldPrice:299, rating:4.8, reviews:892, desc:'Pure aloe vera gel for skin hydration and healing.', img:'https://picsum.photos/400/300?random=32', details:'Organic Aloe Vera Gel extracted from fresh aloe vera leaves. Soothes and hydrates skin, promotes healing, and provides natural anti-inflammatory benefits. Perfect for sunburns, minor cuts, and daily skin care.' },
];

let cart = [];
let wishlist = [];
let currentFilter = 'all';
let searchQuery = '';

function renderProducts(filter, showAll = false) {
  let grid = document.getElementById('productsGrid');
  if (!grid) {
    console.error('productsGrid element not found! Creating it...');
    const section = document.getElementById('products');
    if (section) {
      grid = document.createElement('div');
      grid.id = 'productsGrid';
      grid.className = 'products-grid';
      section.appendChild(grid);
    } else {
      console.error('Products section not found either!');
      return;
    }
  }

  let filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);

  if (searchQuery) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.cat.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const displayedProducts = showAll ? filtered : filtered.slice(0, 8);

  grid.innerHTML = displayedProducts.map(p => `
    <div class="product-card" onclick="openProductModal(${p.id})">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="product-badge ${p.badgeType}">${p.badge}</span>` : ''}
        <button class="product-wishlist ${wishlist.some(w => w.id === p.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${p.id})">${wishlist.some(w => w.id === p.id) ? '❤️' : '♡'}</button>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat.charAt(0).toUpperCase()+p.cat.slice(1)}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.round(p.rating))}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-main">₹${p.price}</span>
            <span class="price-old">₹${p.oldPrice}</span>
          </div>
          <button class="btn-add" onclick="event.stopPropagation(); addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');

  if (!showAll && filtered.length > 8) {
    const loadMoreBtn = document.createElement('div');
    loadMoreBtn.className = 'load-more-container';
    loadMoreBtn.innerHTML = `
      <button class="btn-primary load-more-btn" onclick="renderProducts('${filter}', true)">
        Load More Products (${filtered.length - 8} remaining) →
      </button>
    `;
    grid.appendChild(loadMoreBtn);
  }
}

function setFilter(button, filter) {
  document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
  button.classList.add('active');
  filterProducts(filter);
}

function filterProducts(filter) {
  currentFilter = filter;
  renderProducts(filter);
  document.getElementById('products').scrollIntoView({behavior:'smooth'});
}

function toggleSearch() {
  const searchInput = document.getElementById('searchInput');
  searchInput.style.display = searchInput.style.display === 'block' ? 'none' : 'block';
  if (searchInput.style.display === 'block') {
    searchInput.focus();
  }
}

function searchProducts(query) {
  searchQuery = query;
  renderProducts(currentFilter);
}

function subscribeNewsletter() {
  const emailInput = document.getElementById('emailInput');
  const email = emailInput ? emailInput.value.trim() : '';
  if (!email) {
    showNotif('⚠️ Please enter your email address.');
    return;
  }
  showNotif('✅ Subscribed successfully!');
  if (emailInput) emailInput.value = '';
}

function toggleWishlist(id) {
  const product = products.find(p => p.id === id);
  const existingIndex = wishlist.findIndex(w => w.id === id);
  if (existingIndex > -1) {
    wishlist.splice(existingIndex, 1);
    showNotif('Removed from wishlist 💔');
  } else {
    wishlist.push(product);
    showNotif('Added to wishlist ❤️');
  }
  updateWishlistBadge();
  renderProducts(currentFilter);
}

function updateWishlistBadge() {
  document.getElementById('wishlistBadge').textContent = wishlist.length;
}

function openWishlist() {
  document.getElementById('wishlistOverlay').classList.add('open');
  renderWishlist();
}

function closeWishlist() {
  document.getElementById('wishlistOverlay').classList.remove('open');
}

function renderWishlist() {
  const container = document.getElementById('wishlistItems');
  const footer = document.getElementById('wishlistFooter');
  if (!wishlist.length) {
    container.innerHTML = '<div class="cart-empty">Your wishlist is empty<br><span style="font-size:32px">💚</span></div>';
    footer.style.display = 'none';
    return;
  }
  container.innerHTML = wishlist.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price}</div>
        <button class="remove-btn" onclick="removeFromWishlist(${item.id})">✕ Remove</button>
      </div>
    </div>
  `).join('');
  footer.style.display = 'block';
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter(w => w.id !== id);
  updateWishlistBadge();
  renderWishlist();
  renderProducts(currentFilter);
}

function addAllToCart() {
  wishlist.forEach(item => {
    const existing = cart.find(c => c.id === item.id);
    if (!existing) {
      cart.push({...item, qty:1});
    }
  });
  wishlist = [];
  updateWishlistBadge();
  updateCartBadge();
  renderWishlist();
  renderProducts(currentFilter);
}

function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const content = document.getElementById('productDetailContent');
  content.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-img">
        <img src="${product.img}" alt="${product.name}" loading="lazy"/>
      </div>
      <div class="product-detail-info">
        <div class="product-detail-cat">${product.cat.charAt(0).toUpperCase()+product.cat.slice(1)}</div>
        <h1>${product.name}</h1>
        <div class="product-detail-rating">
          <span class="stars">${'★'.repeat(Math.round(product.rating))}</span>
          <span class="rating-count">${product.rating} (${product.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="product-detail-price">
          <span class="detail-price-main">₹${product.price}</span>
          <span class="detail-price-old">₹${product.oldPrice}</span>
        </div>
        <p class="product-detail-desc">${product.desc}</p>
        <p class="product-detail-details">${product.details}</p>
        <div class="product-detail-actions">
          <button class="btn-detail-wishlist ${wishlist.some(w => w.id === product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id}); this.classList.toggle('active')">
            ${wishlist.some(w => w.id === product.id) ? '❤️ Remove from Wishlist' : '♡ Add to Wishlist'}
          </button>
          <button class="btn-detail-add" onclick="addToCart(${product.id}); closeProductModal(); openCart();">
            🛒 Add to Cart - ₹${product.price}
          </button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('productModal').classList.add('open');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({...p, qty:1});
  updateCartBadge();
  showNotif('✅ Added to cart!');
}

function updateCartBadge() {
  const total = cart.reduce((s,i) => s+i.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  renderCart();
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    container.innerHTML = '<div class="cart-empty">Your cart is empty<br><span style="font-size:32px">🌿</span></div>';
    footer.style.display = 'none';
    return;
  }
  const total = cart.reduce((s,i) => s+i.price*i.qty, 0);
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeItem(${item.id})">✕ Remove</button>
      </div>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = '₹' + total;
  document.getElementById('payTotal').textContent = '₹' + total;
  footer.style.display = 'block';
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCartBadge();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartBadge();
  renderCart();
}

function openPayment() {
  const total = cart.reduce((s,i) => s+i.price*i.qty, 0);
  document.getElementById('payTotal').textContent = '₹' + total;
  document.getElementById('paymentModal').classList.add('open');
}

function closePayment() {
  document.getElementById('paymentModal').classList.remove('open');
  document.getElementById('paymentForm').style.display = 'block';
  document.getElementById('successScreen').classList.remove('show');
}

function selectPayment(el, method) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
}

function placeOrder() {
  const name = document.getElementById('custName').value;
  const phone = document.getElementById('custPhone').value;
  const address = document.getElementById('custAddress').value;
  const city = document.getElementById('custCity').value;
  const pin = document.getElementById('custPin').value;

  if (!name || !phone || !address || !city || !pin) {
    showNotif('⚠️ Please fill all required fields!');
    return;
  }

  const total = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const orderId = 'VM' + Math.floor(100000 + Math.random()*900000);
  const orderDate = new Date().toLocaleString();

  const order = {
    id: orderId,
    date: orderDate,
    customer: { name, phone, address, city, pin },
    items: cart.map(item => ({ id: item.id, name: item.name, price: item.price, qty: item.qty })),
    total: total,
    status: 'Processing'
  };

  const orders = JSON.parse(localStorage.getItem('vitamax_orders') || '[]');
  orders.push(order);
  localStorage.setItem('vitamax_orders', JSON.stringify(orders));
  generateInvoice(order);
  document.getElementById('paymentForm').style.display = 'none';
  document.getElementById('successScreen').classList.add('show');
  cart = [];
  updateCartBadge();
  setTimeout(() => { showNotif('📧 Invoice sent to your email!'); }, 2000);
}

function showNotif(msg) {
  const n = document.getElementById('notif');
  n.textContent = msg;
  n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), 2800);
}

function generateInvoice(order) {
  const gstRate = 0.18;
  const subtotal = order.total / (1 + gstRate);
  const gstAmount = order.total - subtotal;
  const invoiceHTML = `
    <div style="background: white; padding: 20px; border-radius: 10px; max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <div style="text-align: center; border-bottom: 2px solid #1a4a2e; padding-bottom: 20px; margin-bottom: 20px;">
        <h1 style="color: #1a4a2e; margin: 0;">Vitamax Health & Organic</h1>
        <p style="color: #666; margin: 5px 0;">Invoice #${order.id}</p>
        <p style="color: #666; margin: 5px 0;">Date & Time: ${order.date}</p>
        <p style="color: #666; margin: 5px 0; font-size: 12px;">GST No: 33AABCV1234F1Z5</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div>
          <h3 style="color: #1a4a2e; margin-bottom: 10px;">Bill To:</h3>
          <p style="margin: 5px 0;"><strong>${order.customer.name}</strong></p>
          <p style="margin: 5px 0;">${order.customer.address}</p>
          <p style="margin: 5px 0;">${order.customer.city} - ${order.customer.pin}</p>
          <p style="margin: 5px 0;">Phone: ${order.customer.phone}</p>
        </div>
        <div>
          <h3 style="color: #1a4a2e; margin-bottom: 10px;">Ship To:</h3>
          <p style="margin: 5px 0;"><strong>${order.customer.name}</strong></p>
          <p style="margin: 5px 0;">${order.customer.address}</p>
          <p style="margin: 5px 0;">${order.customer.city} - ${order.customer.pin}</p>
          <p style="margin: 5px 0;">Phone: ${order.customer.phone}</p>
        </div>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <thead>
          <tr style="background: #f5f5f5;">
            <th style="border: 1px solid #ddd; padding: 10px; text-align: left;">Item Description</th>
            <th style="border: 1px solid #ddd; padding: 10px; text-align: center;">Qty</th>
            <th style="border: 1px solid #ddd; padding: 10px; text-align: right;">Rate</th>
            <th style="border: 1px solid #ddd; padding: 10px; text-align: right;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${order.items.map(item => `
            <tr>
              <td style="border: 1px solid #ddd; padding: 10px;">
                <strong>${item.name}</strong><br>
                <span style="font-size: 12px; color: #666;">Product ID: ${item.id}</span>
              </td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: center;">${item.qty}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">₹${item.price}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">₹${item.price * item.qty}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="border: 1px solid #ddd; padding: 10px; text-align: right;">Subtotal:</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">₹${subtotal.toFixed(2)}</td>
          </tr>
          <tr>
            <td colspan="3" style="border: 1px solid #ddd; padding: 10px; text-align: right;">GST (18%):</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right;">₹${gstAmount.toFixed(2)}</td>
          </tr>
          <tr style="background: #f5f5f5;">
            <td colspan="3" style="border: 1px solid #ddd; padding: 10px; text-align: right; font-weight: bold;">Total Amount:</td>
            <td style="border: 1px solid #ddd; padding: 10px; text-align: right; font-weight: bold; color: #1a4a2e;">₹${order.total}</td>
          </tr>
        </tfoot>
      </table>

      <div style="border: 1px solid #ddd; border-radius: 8px; padding: 15px; margin-bottom: 20px; background: #f9f9f9;">
        <h4 style="color: #1a4a2e; margin: 0 0 10px 0;">📝 Customer Feedback</h4>
        <p style="margin: 5px 0; font-size: 14px; color: #666;">
          We value your feedback! Please share your experience with our products and service.
        </p>
        <div style="margin-top: 10px; padding: 10px; background: white; border-radius: 5px; border: 1px solid #ddd;">
          <p style="margin: 0; font-size: 12px; color: #666;">
            <strong>Rate our service:</strong> ⭐⭐⭐⭐⭐<br>
            <strong>Comments:</strong> ____________________________________________<br>
            ____________________________________________________________<br>
            <strong>Contact for follow-up:</strong> ☐ Yes ☐ No
          </p>
        </div>
      </div>

      <div style="text-align: center; color: #666; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
        <p><strong>Terms & Conditions:</strong></p>
        <p>• All products are natural and organic</p>
        <p>• Prices include GST as applicable</p>
        <p>• Delivery within 1-3 business days</p>
        <p>• For any queries, contact: +91 98765 43210 | hello@vitamax.in</p>
        <p style="margin-top: 15px;"><strong>Thank you for choosing Vitamax Health & Organic!</strong></p>
      </div>
    </div>
  `;
  localStorage.setItem('last_invoice', invoiceHTML);
  sendOrderToOwner(order);
  document.getElementById('successScreen').innerHTML = `
    <div class="success-icon">🎉</div>
    <h3>Order Placed Successfully!</h3>
    <p>Thank you for choosing Vitamax! Your order has been received and will be dispatched within 24 hours.</p>
    <div style="background:var(--green-pale); border-radius:12px; padding:16px; margin:20px 0; font-size:14px; color:var(--green-deep);">
      <strong>Order #${order.id}</strong><br>
      <span style="font-size:12px; color:var(--text-light);">Estimated delivery: 1–3 business days</span>
    </div>
    <button class="btn-primary" onclick="viewInvoice()" style="border:none; cursor:pointer; margin-bottom:10px;">📄 View Invoice</button>
    <button class="btn-primary" onclick="closePayment(); closeCart();" style="border:none; cursor:pointer; background:#666;">Continue Shopping</button>
  `;
}

function sendOrderToOwner(order) {
  const ownerNotification = {
    type: 'new_order',
    orderId: order.id,
    timestamp: new Date().toISOString(),
    customer: order.customer,
    items: order.items,
    total: order.total,
    status: order.status
  };
  const ownerInbox = JSON.parse(localStorage.getItem('owner_inbox') || '[]');
  ownerInbox.unshift(ownerNotification);
  localStorage.setItem('owner_inbox', JSON.stringify(ownerInbox));
  console.log('📧 New Order Notification:', ownerNotification);
}

function viewInvoice() {
  const invoice = localStorage.getItem('last_invoice');
  if (invoice) {
    const newWindow = window.open('', '_blank');
    newWindow.document.write(`
      <html>
        <head>
          <title>Vitamax Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            @media print {
              body { margin: 0; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          ${invoice}
          <br><br>
          <button onclick="window.print()" style="padding: 10px 20px; background: #1a4a2e; color: white; border: none; border-radius: 5px; cursor: pointer;">🖨️ Print Invoice</button>
          <button onclick="window.close()" style="padding: 10px 20px; background: #666; color: white; border: none; border-radius: 5px; cursor: pointer; margin-left: 10px;">Close</button>
        </body>
      </html>
    `);
  }
}

function showAdminPanel() {
  const orders = JSON.parse(localStorage.getItem('vitamax_orders') || '[]');
  const ownerInbox = JSON.parse(localStorage.getItem('owner_inbox') || '[]');
  const adminHTML = `
    <div style="padding: 20px; max-width: 1200px; margin: 0 auto;">
      <h1 style="color: #1a4a2e; text-align: center; margin-bottom: 30px;">Vitamax Admin Panel</h1>
      <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 10px; padding: 20px; margin-bottom: 30px;">
        <h2 style="color: #856404; margin-bottom: 15px;">📧 Owner Notifications (${ownerInbox.length})</h2>
        ${ownerInbox.length === 0 ? '<p style="color: #856404;">No new notifications.</p>' :
          ownerInbox.slice(0, 5).map(notification => `
            <div style="background: white; border-radius: 8px; padding: 15px; margin-bottom: 10px; border-left: 4px solid #1a4a2e;">
              <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                <div>
                  <strong style="color: #1a4a2e;">New Order: ${notification.orderId}</strong><br>
                  <span style="color: #666; font-size: 14px;">${new Date(notification.timestamp).toLocaleString()}</span>
                </div>
                <span style="background: #28a745; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${notification.status}</span>
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Customer:</strong> ${notification.customer.name} | ${notification.customer.phone}<br>
                <strong>Address:</strong> ${notification.customer.address}, ${notification.customer.city} - ${notification.customer.pin}
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Items:</strong> ${notification.items.map(item => `${item.name} (${item.qty})`).join(', ')}
              </div>
              <div style="text-align: right;">
                <strong>Total: ₹${notification.total}</strong>
              </div>
            </div>
          `).join('')
        }
        ${ownerInbox.length > 5 ? `<p style="text-align: center; color: #856404;">... and ${ownerInbox.length - 5} more notifications</p>` : ''}
      </div>
      <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <h2 style="color: #1a4a2e; margin-bottom: 20px;">Recent Orders (${orders.length})</h2>
        ${orders.length === 0 ? '<p>No orders yet.</p>' :
          orders.reverse().map(order => `
            <div style="border: 1px solid #ddd; border-radius: 8px; padding: 15px; margin-bottom: 15px;">
              <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                <div>
                  <strong>Order #${order.id}</strong><br>
                  <span style="color: #666; font-size: 14px;">${order.date}</span>
                </div>
                <span style="background: ${order.status === 'Processing' ? '#ffa500' : '#28a745'}; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${order.status}</span>
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Customer:</strong> ${order.customer.name} | ${order.customer.phone}<br>
                <strong>Address:</strong> ${order.customer.address}, ${order.customer.city} - ${order.customer.pin}
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Items:</strong> ${order.items.map(item => `${item.name} (${item.qty})`).join(', ')}
              </div>
              <div style="text-align: right;">
                <strong>Total: ₹${order.total}</strong>
              </div>
            </div>
          `).join('')
        }
      </div>
    </div>
  `;
  const newWindow = window.open('', '_blank');
  newWindow.document.write(`
    <html>
      <head>
        <title>Vitamax Admin Panel</title>
        <style>
          body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        </style>
      </head>
      <body>${adminHTML}</body>
    </html>
  `);
}

renderProducts('all');
