// --- GLOBAL VARIABLES ---
let currentProduct = null;
let allProducts = [];

// ==========================================
// 1. AUTHENTICATION
// ==========================================

function updateAuthUI() {
    const authContainer = document.getElementById('authButtons');
    if (!authContainer) return;
    
    const user = localStorage.getItem('fleepcart_user');
    
    if (user) {
        const userData = JSON.parse(user);
        authContainer.innerHTML = `<span style="margin-right: 15px; font-weight: bold;">Hi, ${userData.name}!</span> <button onclick="handleLogout()" style="padding: 6px 12px; border: 1px solid var(--border); border-radius: 4px; background: #fff; cursor: pointer; transition: 0.2s;">Logout</button>`;
    } else {
        authContainer.innerHTML = `<a href="login.html" class="nav-link" style="font-weight: bold; color: var(--primary);">Login</a>`;
    }
}
updateAuthUI();

function handleLogout() { localStorage.removeItem('fleepcart_token'); localStorage.removeItem('fleepcart_user'); window.location.reload(); }
function redirectIfLoggedIn() { if (localStorage.getItem('fleepcart_token')) window.location.href = 'index.html'; }

async function handleLogin() {
    const email = document.getElementById('email').value, password = document.getElementById('password').value, errorBox = document.getElementById('authError');
    try {
        const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
        const data = await res.json();
        if (res.ok) { localStorage.setItem('fleepcart_token', data.token); localStorage.setItem('fleepcart_user', JSON.stringify(data.user)); window.location.href = 'index.html'; } 
        else errorBox.innerText = data.error;
    } catch (err) { errorBox.innerText = "Something went wrong. Try again."; }
}

async function handleRegister() {
    const name = document.getElementById('name').value, email = document.getElementById('email').value, password = document.getElementById('password').value, errorBox = document.getElementById('authError');
    try {
        const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
        const data = await res.json();
        if (res.ok) { localStorage.setItem('fleepcart_token', data.token); localStorage.setItem('fleepcart_user', JSON.stringify(data.user)); window.location.href = 'index.html'; } 
        else errorBox.innerText = data.error;
    } catch (err) { errorBox.innerText = "Something went wrong. Try again."; }
}

// ==========================================
// 2. HOME PAGE
// ==========================================

async function initHomePage() {
    const grid = document.getElementById('productGrid');
    if (!grid) return; 
    try {
        const response = await fetch('/api/products');
        allProducts = await response.json(); 
        renderProducts(allProducts);
        updateCartCount();
    } catch (error) { grid.innerHTML = '<p style="padding: 20px;">Failed to load products.</p>'; }
}

function renderProducts(productsToRender) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    grid.innerHTML = ''; 
    
    if (productsToRender.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; padding: 40px; font-size: 18px; color: #878787;">No products found.</p>';
        return;
    }

    productsToRender.forEach(product => {
        // Formats numbers nicely with commas
        const ratingCountDisplay = product.ratingCount ? product.ratingCount.toLocaleString() : '1,244';
        const formattedPrice = product.price.toLocaleString('en-IN');
        const formattedOriginal = product.originalPrice.toLocaleString('en-IN');

        grid.innerHTML += `
            <div class="product-card" onclick="window.location.href='product.html?id=${product._id}'">
                <div class="card-img-wrapper">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                
                <h3 class="card-title" title="${product.name}">${product.name}</h3>
                
                <div class="card-rating">
                    <div class="rating-badge">
                        ${product.rating || '4.5'} 
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
                    </div>
                    <span class="rating-count">(${ratingCountDisplay})</span>
                </div>

                <div class="card-pricing">
                    <span class="price-current">₹${formattedPrice}</span>
                    <span class="price-original">₹${formattedOriginal}</span>
                    <span class="price-discount">${product.discountPercentage}% off</span>
                </div>
            </div>
        `;
    });
}

function filterCategory(categoryName) {
    if (!categoryName) { renderProducts(allProducts); document.getElementById('sectionTitle').innerHTML = 'Best Deals <span>Today</span>'; } 
    else { const filtered = allProducts.filter(p => p.category === categoryName); renderProducts(filtered); document.getElementById('sectionTitle').innerHTML = `${categoryName} <span>Deals</span>`; }
}

function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const searched = allProducts.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    renderProducts(searched); document.getElementById('sectionTitle').innerHTML = `Search Results <span>"${query}"</span>`;
}

// ==========================================
// 3. PRODUCT PAGE (CRASH-PROOF)
// ==========================================

async function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    if (!productId || !document.getElementById('pdName')) return;

    try {
        const response = await fetch(`/api/products/${productId}`);
        if (!response.ok) throw new Error("Product not found in Database");
        currentProduct = await response.json(); 
        if (!currentProduct || !currentProduct.name) throw new Error("Invalid Product Data");

        const safeSetText = (id, txt) => { const el = document.getElementById(id); if(el) el.innerText = txt; };
        const safeSetHTML = (id, html) => { const el = document.getElementById(id); if(el) el.innerHTML = html; };

        // Formats numbers nicely with commas
        const ratingCountDisplay = currentProduct.ratingCount ? currentProduct.ratingCount.toLocaleString() : '1,244';
        const reviewCountDisplay = currentProduct.reviewCount ? currentProduct.reviewCount.toLocaleString() : '142';
        const formattedPrice = currentProduct.price.toLocaleString('en-IN');
        const formattedOriginal = currentProduct.originalPrice.toLocaleString('en-IN');

        safeSetText('pdName', currentProduct.name);
        safeSetText('breadcrumbName', currentProduct.name);
        safeSetText('breadcrumbCategory', currentProduct.category);
        
        safeSetHTML('pdRating', `<span style="color: white; background: #388e3c; padding: 4px 8px; border-radius: 4px; font-size: 14px; font-weight: bold;">${currentProduct.rating || '4.5'} ★</span> <span style="color: #878787; font-size: 14px; margin-left: 8px; font-weight: 500;">${ratingCountDisplay} Ratings & ${reviewCountDisplay} Reviews</span>`);
        safeSetText('pdDescription', currentProduct.description || "No description available for this product.");
        
        safeSetText('pdPrice', `₹${formattedPrice}`);
        safeSetHTML('pdOriginal', `<del style="color: #878787; font-size: 16px; margin-left: 10px;">₹${formattedOriginal}</del> <span style="color: #388e3c; font-size: 16px; font-weight: bold; margin-left: 10px;">${currentProduct.discountPercentage}% off</span>`);
        
        const imgEl = document.getElementById('mainImage');
        if (imgEl) imgEl.src = currentProduct.image;

        renderPriceChart(currentProduct.priceHistory);
        getAIPrediction(currentProduct.priceHistory);
        updateCartCount();
    } catch (error) { 
        console.error("Crash prevented:", error);
        const nameEl = document.getElementById('pdName');
        if (nameEl) nameEl.innerText = "Product not found! Please go back to the Home page and click a product."; 
    }
}

function renderPriceChart(priceHistory) {
    const ctx = document.getElementById('priceChart');
    if(!ctx || !priceHistory) return;
    new Chart(ctx.getContext('2d'), { type: 'line', data: { labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Current'], datasets: [{ label: 'Price (₹)', data: priceHistory, borderColor: '#5c33f6', backgroundColor: 'rgba(92, 51, 246, 0.1)', borderWidth: 2, tension: 0.3, fill: true }] } });
}

async function getAIPrediction(priceHistory) {
    const aiBox = document.getElementById('aiPrediction');
    if(!aiBox || !priceHistory) return;
    try {
        const response = await fetch('/api/predict-price', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ priceHistory }) });
        const data = await response.json();
        aiBox.innerHTML = `<strong>Fleepcart AI:</strong> ${data.prediction}`;
    } catch (error) { aiBox.innerHTML = "⚠️ AI Prediction unavailable."; }
}

// ==========================================
// 4. CART & ADDRESS
// ==========================================

function getCart() { return localStorage.getItem('fleepcart_items') ? JSON.parse(localStorage.getItem('fleepcart_items')) : []; }
function updateCartCount() { const el = document.getElementById('cartCount'); if (el) el.innerText = getCart().length; }

function handleAddToCart() {
    if (!currentProduct) return;
    let cart = getCart(); cart.push(currentProduct);
    localStorage.setItem('fleepcart_items', JSON.stringify(cart));
    updateCartCount(); showToast("Added to Cart successfully!");
}

function handleBuyNow() { handleAddToCart(); window.location.href = 'cart.html'; }

async function loadAddresses() {
    const userStr = localStorage.getItem('fleepcart_user'), select = document.getElementById('deliveryAddress');
    if (!select || !userStr) return;
    try {
        const res = await fetch(`/api/users/${JSON.parse(userStr).email}/addresses`), addresses = await res.json();
        if (addresses.length === 0) select.innerHTML = '<option value="">-- No saved addresses. Please add one! --</option>';
        else { select.innerHTML = '<option value="">-- Select a saved delivery address --</option>'; addresses.forEach(addr => select.innerHTML += `<option value="${addr}">${addr}</option>`); }
    } catch (err) { console.error("Failed to load addresses"); }
}

async function saveNewAddress() {
    const newAddr = document.getElementById('newAddressInput').value;
    if (!newAddr.trim()) return showToast("⚠️ Address cannot be empty!");
    const userStr = localStorage.getItem('fleepcart_user');
    if (!userStr) return showToast("⚠️ Please login first!");
    try {
        const res = await fetch(`/api/users/${JSON.parse(userStr).email}/addresses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ address: newAddr }) });
        if (res.ok) { document.getElementById('newAddressInput').value = ''; document.getElementById('newAddressForm').style.display = 'none'; loadAddresses(); showToast("✅ Address saved!"); }
    } catch (err) { showToast("⚠️ Error saving address."); }
}

function initCartPage() {
    const cartBody = document.getElementById('cartBody'); if (!cartBody) return;
    const cart = getCart(); updateCartCount();
    if (localStorage.getItem('fleepcart_token')) loadAddresses();
    else { const select = document.getElementById('deliveryAddress'); if (select) select.innerHTML = '<option value="">-- Please login to select address --</option>'; }

    if (cart.length === 0) {
        cartBody.innerHTML = '<div style="padding: 40px; text-align: center; font-size: 18px; color: #878787;">Your cart is empty! <br><br> <a href="index.html" style="color: var(--primary); text-decoration: none; font-weight: bold;">Go Shopping</a></div>';
        const section = document.getElementById('deliveryAddress'); if(section) section.parentElement.style.display = 'none'; return;
    }

    let html = '', total = 0, originalTotal = 0;
    cart.forEach((item, index) => {
        total += item.price; originalTotal += item.originalPrice;
        const formattedPrice = item.price.toLocaleString('en-IN');
        const formattedOriginal = item.originalPrice.toLocaleString('en-IN');
        
        html += `<div style="display: flex; gap: 20px; padding: 20px; border-bottom: 1px solid var(--border);">
            <img src="${item.image}" style="width: 100px; height: 100px; object-fit: contain; border-radius: 8px;">
            <div><h3 style="margin-bottom: 5px; color: var(--text-main); font-size: 16px;">${item.name}</h3><p style="color: var(--text-muted); margin-bottom: 10px; font-size: 14px;">${item.category}</p>
            <p style="font-weight: bold; font-size: 18px; color: var(--text-main);">₹${formattedPrice} <del style="color: var(--text-muted); font-size: 14px; font-weight: normal; margin-left: 5px;">₹${formattedOriginal}</del> <span style="color: var(--green); font-size: 14px; font-weight: bold; margin-left: 8px;">${item.discountPercentage}% OFF</span></p>
            <button onclick="removeFromCart(${index})" style="margin-top: 15px; padding: 6px 15px; cursor: pointer; border: 1px solid var(--border); background: white; border-radius: 4px; color: #e91e63; font-weight: 500; transition: 0.2s;">Remove</button></div></div>`;
    });
    cartBody.innerHTML = html;
    
    document.getElementById('cartItemCount').innerText = cart.length; 
    document.getElementById('priceItemCount').innerText = cart.length;
    document.getElementById('totalMRP').innerText = originalTotal.toLocaleString('en-IN'); 
    document.getElementById('totalDiscount').innerText = (originalTotal - total).toLocaleString('en-IN');
    document.getElementById('finalTotal').innerText = (total + 40).toLocaleString('en-IN'); 
    document.getElementById('savingsDisplay').innerText = (originalTotal - total).toLocaleString('en-IN');
}

function removeFromCart(index) { let cart = getCart(); cart.splice(index, 1); localStorage.setItem('fleepcart_items', JSON.stringify(cart)); initCartPage(); }

function handleCheckout() {
    if (getCart().length === 0) return showToast("Cart is empty!");
    if (!localStorage.getItem('fleepcart_token')) { showToast("Please login to place your order!"); setTimeout(() => { window.location.href = 'login.html'; }, 1500); return; }
    const addr = document.getElementById('deliveryAddress');
    if (addr && addr.value === "") { showToast("⚠️ Please select or add a delivery address!"); addr.focus(); return; }
    localStorage.removeItem('fleepcart_items'); initCartPage(); showToast("🎉 Order Placed Successfully!");
}

function showToast(msg) { const t = document.getElementById('toast'); if(t) { t.innerText = msg; t.className = "toast show"; setTimeout(() => t.className = t.className.replace("show", ""), 3000); } else alert(msg); }