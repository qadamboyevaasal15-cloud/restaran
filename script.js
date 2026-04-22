const menuItems = [
    { id: 1, name: "Osh", category: "main", price: 25000, emoji: "🍚", desc: "An'anaviy o'zbek oshi qo'y go'shti bilan" },
    { id: 2, name: "Lag'mon", category: "main", price: 22000, emoji: "🍜", desc: "Qo'lda cho'zilgan lag'mon" },
    { id: 3, name: "Somsa", category: "main", price: 8000, emoji: "🥟", desc: "Gazak somsasi go'shti bilan" },
    { id: 4, name: "Shashlik", category: "main", price: 18000, emoji: "🍖", desc: "Qo'y shashligi" },
    { id: 5, name: "Manti", category: "main", price: 12000, emoji: "🥟", desc: "Bug'doy xamiri, go'sht" },
    { id: 6, name: "Shorva", category: "soup", price: 15000, emoji: "🍲", desc: "O'zbekcha sho'rva" },
    { id: 7, name: "Mastava", category: "soup", price: 12000, emoji: "🍲", desc: "Guruch va sabzavotli sho'rva" },
    { id: 8, name: "Dimlama", category: "main", price: 28000, emoji: "🥘", desc: "Sabzavot va go'shtli dimlama" },
    { id: 9, name: "Assal", category: "salad", price: 15000, emoji: "🥗", desc: "Sabzavotlar aralashmasi" },
    { id: 10, name: "Karam", category: "salad", price: 10000, emoji: "🥗", desc: "Koreancha karam" },
    { id: 11, name: "Ko'k choy", category: "drink", price: 5000, emoji: "🍵", desc: "An'anaviy yashil choy" },
    { id: 12, name: "Qora choy", category: "drink", price: 5000, emoji: "🍵", desc: "Qora choy" },
    { id: 13, name: "Kompot", category: "drink", price: 8000, emoji: "🧃", desc: "Meva kompoti" },
    { id: 14, name: "Suv", category: "drink", price: 3000, emoji: "💧", desc: "0.5l shisha suv" },
    { id: 15, name: "Panira", category: "salad", price: 12000, emoji: "🧀", desc: "Taza panir" }
];

let cart = [];

function renderMenu(category = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    const filtered = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    menuGrid.innerHTML = filtered.map(item => `
        <div class="menu-item">
            <div class="item-img">${item.emoji}</div>
            <div class="item-content">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="price-row">
                    <span class="price">${item.price.toLocaleString()} so'm</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">Qo'shish</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartCount();
    alert(`${item.name} savatga qo'shildi!`);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Savat bo\'sh</p>';
        document.querySelector('.total-price').textContent = '0 so\'m';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-bottom:1px solid #eee;">
            <div>
                <strong>${item.name}</strong><br>
                <small>${item.price.toLocaleString()} so'm x ${item.quantity}</small>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.querySelector('.total-price').textContent = total.toLocaleString() + ' so\'m';
}

function changeQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartCount();
    renderCart();
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(btn.dataset.category);
    });
});

document.querySelector('.cart-icon').addEventListener('click', () => {
    document.getElementById('cartModal').classList.add('active');
    renderCart();
});

document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartModal').classList.remove('active');
});

document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Savat bo\'sh!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`Buyurtmangiz qabul qilindi!\nJami: ${total.toLocaleString()} so'm`);
    cart = [];
    updateCartCount();
    renderCart();
    document.getElementById('cartModal').classList.remove('active');
});

document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Stolingiz muvaffaqiyatli bron qilindi! Tez orada siz bilan bog\'lanamiz.');
    e.target.reset();
});

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '60px';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = '#fff';
    navLinks.style.padding = '20px';
    navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
});

renderMenu();