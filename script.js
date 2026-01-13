// Initial Products Database
let products = [
    { id: 1, name: "Apple iPhone 13 Pro", price: 999.00, cat: "Smartphones", img: "https://images.unsplash.com/photo-1632649680184-75f0701d203e?w=400", featured: true },
    { id: 2, name: "Sony Wireless Headphones", price: 199.00, cat: "Audio", img: "https://images.unsplash.com/photo-1546435770-a3e426ff472b?w=400", featured: true },
    { id: 3, name: "Samsung 4K Smart TV", price: 749.90, cat: "Electronics", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400", featured: true },
    { id: 4, name: "Dell XPS 13 Laptop", price: 1199.00, cat: "Laptops", img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400", featured: true }
];

let cart = [];

// Function to Switch Pages
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    
    const target = document.getElementById(pageId);
    if(target) {
        target.classList.add('active');
        window.scrollTo(0,0);
    }
}

// Render Products to Home and Shop
function renderProducts() {
    const featuredGrid = document.getElementById('featuredGrid');
    const allGrid = document.getElementById('allProducts');

    // Featured (Home)
    featuredGrid.innerHTML = products.filter(p => p.featured).map(p => createHTML(p)).join('');
    
    // All (Shop)
    allGrid.innerHTML = products.map(p => createHTML(p)).join('');
}

function createHTML(p) {
    return `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <h4>${p.name}</h4>
            <span class="price">KES ${p.price}</span>
            <button class="btn-shop" onclick="addToCart(${p.id})">Shop Now</button>
        </div>
    `;
}

// Cart Logic
function addToCart(id) {
    const p = products.find(i => i.id === id);
    cart.push(p);
    document.getElementById('cart-count').innerText = cart.length;
    updateCartList();
    alert("Added " + p.name + " to cart!");
}

function updateCartList() {
    let total = 0;
    const list = document.getElementById('cartList');
    list.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `<div style="padding:10px; border-bottom:1px solid #ddd; display:flex; justify-content:space-between;">
            <span>${item.name}</span> <strong>KES ${item.price}</strong>
        </div>`;
    }).join('');
    document.getElementById('cartTotal').innerText = total;
}

// Admin Login
function login() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    const err = document.getElementById('loginError');

    if(u === "admin" && p === "admin123") {
        showPage('admin');
    } else {
        err.innerText = "Invalid Username or Password";
    }
}

// Add Product (Admin)
function addProduct() {
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const img = document.getElementById('pImg').value;
    const cat = document.getElementById('pCat').value;

    if(name && price && img) {
        products.push({ id: Date.now(), name, price: parseFloat(price), img, cat, featured: true });
        renderProducts();
        alert("Product Uploaded!");
        showPage('home');
    }
}

// Category Filter
function filterCategory(catName) {
    const filtered = products.filter(p => p.cat === catName);
    const allGrid = document.getElementById('allProducts');
    allGrid.innerHTML = filtered.map(p => createHTML(p)).join('');
    showPage('products');
}

// Search
function searchProduct() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    const allGrid = document.getElementById('allProducts');
    allGrid.innerHTML = filtered.map(p => createHTML(p)).join('');
    showPage('products');
}

// Initialize shop
window.onload = renderProducts;