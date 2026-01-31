// Placeholder SVG для демонстрации
const createPlaceholder = (text) => {
    const svg = `<svg width="1000" height="1333" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad${text.replace(/\s/g, '')}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#8B0000;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#5C0000;stop-opacity:1" />
            </linearGradient>
        </defs>
        <rect width="1000" height="1333" fill="url(#grad${text.replace(/\s/g, '')})"/>
        <text x="500" y="650" font-family="Arial, sans-serif" font-size="50" font-weight="bold" fill="white" text-anchor="middle">FLEEXSTORE</text>
        <text x="500" y="720" font-family="Arial, sans-serif" font-size="35" fill="rgba(255,255,255,0.9)" text-anchor="middle">${text}</text>
    </svg>`;
    return 'data:image/svg+xml;base64,' + btoa(svg);
};

// Данные товаров
const products = {
    jeans: [
        {
            id: 1,
            name: 'Flared Jeans Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('JEANS #1'),
                createPlaceholder('JEANS #1 - MODEL'),
                createPlaceholder('JEANS #1 - DETAIL')
            ]
        },
        {
            id: 2,
            name: 'Flared Jeans Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('JEANS #2'),
                createPlaceholder('JEANS #2 - MODEL'),
                createPlaceholder('JEANS #2 - DETAIL')
            ]
        },
        {
            id: 3,
            name: 'Flared Jeans Red Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('RED JEANS #1'),
                createPlaceholder('RED JEANS #1 - MODEL'),
                createPlaceholder('RED JEANS #1 - DETAIL')
            ]
        },
        {
            id: 4,
            name: 'Flared Jeans Red Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('RED JEANS #2'),
                createPlaceholder('RED JEANS #2 - MODEL'),
                createPlaceholder('RED JEANS #2 - DETAIL')
            ]
        },
        {
            id: 5,
            name: 'Flared Jeans Brown Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('BROWN JEANS'),
                createPlaceholder('BROWN JEANS - MODEL'),
                createPlaceholder('BROWN JEANS - DETAIL')
            ]
        },
        {
            id: 6,
            name: 'Flared Jeans Purple Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('PURPLE JEANS'),
                createPlaceholder('PURPLE JEANS - MODEL'),
                createPlaceholder('PURPLE JEANS - DETAIL')
            ]
        },
        {
            id: 7,
            name: 'Flared Jeans Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('JEANS #3'),
                createPlaceholder('JEANS #3 - MODEL'),
                createPlaceholder('JEANS #3 - DETAIL')
            ]
        },
        {
            id: 8,
            name: 'Flared Jeans Distressed',
            price: 3899,
            category: 'jeans',
            images: [
                createPlaceholder('JEANS #4'),
                createPlaceholder('JEANS #4 - MODEL'),
                createPlaceholder('JEANS #4 - DETAIL')
            ]
        }
    ],
    zipHoodie: [
        {
            id: 9,
            name: 'Fleex Zip-Hoodie',
            price: 4999,
            category: 'zip-hoodie',
            images: [
                createPlaceholder('ZIP-HOODIE'),
                createPlaceholder('ZIP-HOODIE - MODEL'),
                createPlaceholder('ZIP-HOODIE - DETAIL')
            ]
        }
    ]
};

// Состояние приложения
let cart = [];
let currentProduct = null;
let isAdmin = false;
let salesData = [];

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    initializeProducts();
    initializeEventListeners();
    loadCartFromStorage();
    loadSalesData();
});

// Инициализация товаров
function initializeProducts() {
    const jeansGrid = document.getElementById('jeansGrid');
    const zipHoodieGrid = document.getElementById('zipHoodieGrid');
    
    products.jeans.forEach(product => {
        jeansGrid.appendChild(createProductCard(product));
    });
    
    products.zipHoodie.forEach(product => {
        zipHoodieGrid.appendChild(createProductCard(product));
    });
}

// Создание карточки товара
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.images[0]}" alt="${product.name}" class="product-image">
        <div class="product-card-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-card-price">${product.price}₽</p>
        </div>
    `;
    
    card.addEventListener('click', () => openProductModal(product));
    
    return card;
}

// Открытие модала товара
function openProductModal(product) {
    currentProduct = product;
    const modal = document.getElementById('productModal');
    const mainImage = document.getElementById('modalMainImage');
    const thumbsContainer = document.getElementById('galleryThumbs');
    const productName = document.getElementById('modalProductName');
    const productPrice = document.getElementById('modalProductPrice');
    
    // Устанавливаем основное изображение
    mainImage.src = product.images[0];
    
    // Создаем превью
    thumbsContainer.innerHTML = '';
    product.images.forEach((img, index) => {
        const thumb = document.createElement('div');
        thumb.className = `gallery-thumb ${index === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${img}" alt="${product.name}">`;
        thumb.addEventListener('click', () => {
            mainImage.src = img;
            document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
        thumbsContainer.appendChild(thumb);
    });
    
    productName.textContent = product.name;
    productPrice.textContent = `${product.price}₽`;
    
    modal.classList.add('active');
}

// Инициализация обработчиков событий
function initializeEventListeners() {
    // Кнопки навигации
    document.getElementById('searchBtn').addEventListener('click', openSearchModal);
    document.getElementById('cartBtn').addEventListener('click', openCartModal);
    
    // Закрытие модалов
    document.getElementById('closeSearch').addEventListener('click', closeSearchModal);
    document.getElementById('closeCart').addEventListener('click', closeCartModal);
    document.getElementById('closeProduct').addEventListener('click', closeProductModal);
    document.getElementById('closeCheckout').addEventListener('click', closeCheckoutModal);
    
    // Закрытие по клику вне модала
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('search-modal')) closeSearchModal();
        if (e.target.classList.contains('cart-modal')) closeCartModal();
        if (e.target.classList.contains('product-modal')) closeProductModal();
        if (e.target.classList.contains('checkout-modal')) closeCheckoutModal();
    });
    
    // Поиск
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Добавление в корзину
    document.getElementById('addToCartBtn').addEventListener('click', addToCart);
    
    // Оформление заказа
    document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);
    document.getElementById('orderForm').addEventListener('submit', handleOrder);
    
    // Информация о размерах
    document.getElementById('sizeInfoBtn').addEventListener('click', toggleSizeInfo);
    
    // Админ панель
    document.getElementById('adminLoginBtn').addEventListener('click', toggleAdminPanel);
}

// Поиск
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const resultsContainer = document.getElementById('searchResults');
    
    if (!query) {
        resultsContainer.innerHTML = '';
        return;
    }
    
    const allProducts = [...products.jeans, ...products.zipHoodie];
    const results = allProducts.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.includes(query)
    );
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p style="color: var(--gray-text); padding: 20px;">Ничего не найдено</p>';
        return;
    }
    
    // Автоматический переход к секции
    if (query.includes('джинс') || query.includes('jeans')) {
        setTimeout(() => {
            closeSearchModal();
            document.getElementById('jeans-section').scrollIntoView({ behavior: 'smooth' });
        }, 500);
    } else if (query.includes('кофт') || query.includes('зип') || query.includes('худи') || query.includes('hoodie')) {
        setTimeout(() => {
            closeSearchModal();
            document.getElementById('zip-hoodie-section').scrollIntoView({ behavior: 'smooth' });
        }, 500);
    }
    
    resultsContainer.innerHTML = results.map(p => `
        <div class="product-card" onclick="openProductModal(${JSON.stringify(p).replace(/"/g, '&quot;')})">
            <img src="${p.images[0]}" alt="${p.name}" class="product-image">
            <div class="product-card-info">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-card-price">${p.price}₽</p>
            </div>
        </div>
    `).join('');
}

// Корзина
function addToCart() {
    if (!currentProduct) return;
    
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...currentProduct,
            quantity: 1
        });
    }
    
    updateCart();
    saveCartToStorage();
    closeProductModal();
    
    // Показываем уведомление
    showNotification('Товар добавлен в корзину');
}

function updateCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: var(--gray-text); text-align: center; padding: 40px;">Корзина пуста</p>';
        cartTotal.textContent = '0₽';
        cartCount.textContent = '0';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.images[0]}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price}₽</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">-</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total.toLocaleString('ru-RU')}₽`;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;
    
    if (cart[itemIndex].quantity > 1) {
        cart[itemIndex].quantity -= 1;
    } else {
        cart.splice(itemIndex, 1);
    }
    
    updateCart();
    saveCartToStorage();
}

// Оформление заказа
function handleOrder(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        fullName: formData.get('fullName'),
        telegram: formData.get('telegram'),
        phone: formData.get('phone'),
        measurements: formData.get('measurements'),
        items: cart.map(item => `${item.name} (${item.quantity} шт.) - ${item.price * item.quantity}₽`).join('\n'),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Формируем сообщение для Telegram
    const message = `
🛍 НОВЫЙ ЗАКАЗ

👤 ФИО: ${orderData.fullName}
📱 Telegram: ${orderData.telegram}
📞 Телефон: ${orderData.phone}

📏 Замеры:
${orderData.measurements}

🛒 Товары:
${orderData.items}

💰 Итого: ${orderData.total.toLocaleString('ru-RU')}₽
    `.trim();
    
    // Отправка в Telegram
    sendToTelegram(message);
    
    // Сохраняем данные о продаже
    saveSale(orderData);
    
    // Очищаем корзину
    cart = [];
    updateCart();
    saveCartToStorage();
    
    closeCheckoutModal();
    showNotification('Заказ успешно оформлен! Мы свяжемся с вами в ближайшее время.');
    
    e.target.reset();
}

function sendToTelegram(message) {
    // Здесь вы можете интегрировать Telegram Bot API
    // Для этого вам нужно создать бота и получить токен
    const botToken = 'YOUR_BOT_TOKEN';
    const chatId = '@flex_sn'; // или ID чата
    
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'HTML'
        })
    })
    .then(response => response.json())
    .then(data => console.log('Сообщение отправлено в Telegram:', data))
    .catch(error => console.error('Ошибка отправки в Telegram:', error));
}

// Уведомления
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-red);
        color: white;
        padding: 20px 30px;
        border-radius: 12px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(139, 0, 0, 0.4);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Модалы
function openSearchModal() {
    document.getElementById('searchModal').classList.add('active');
    document.getElementById('searchInput').focus();
}

function closeSearchModal() {
    document.getElementById('searchModal').classList.remove('active');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
}

function openCartModal() {
    document.getElementById('cartModal').classList.add('active');
}

function closeCartModal() {
    document.getElementById('cartModal').classList.remove('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    currentProduct = null;
}

function openCheckoutModal() {
    if (cart.length === 0) {
        showNotification('Корзина пуста!');
        return;
    }
    closeCartModal();
    document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
}

function toggleSizeInfo() {
    document.getElementById('sizeInfoText').classList.toggle('active');
}

// LocalStorage
function saveCartToStorage() {
    localStorage.setItem('fleexstore_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('fleexstore_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}

function saveSale(orderData) {
    salesData.push({
        ...orderData,
        date: new Date().toISOString()
    });
    localStorage.setItem('fleexstore_sales', JSON.stringify(salesData));
}

function loadSalesData() {
    const saved = localStorage.getItem('fleexstore_sales');
    if (saved) {
        salesData = JSON.parse(saved);
    }
}

// Админ панель
function toggleAdminPanel() {
    const password = prompt('Введите пароль администратора:');
    if (password === 'admin123') { // Измените пароль на свой
        isAdmin = true;
        document.getElementById('adminPanel').classList.add('active');
        updateAdminPanel();
    } else {
        alert('Неверный пароль!');
    }
}

function updateAdminPanel() {
    const statsContainer = document.getElementById('salesStats');
    const productsContainer = document.getElementById('adminProductsList');
    
    // Статистика продаж
    const totalSales = salesData.reduce((sum, sale) => sum + sale.total, 0);
    const totalOrders = salesData.length;
    
    statsContainer.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 20px;">
            <div style="background: var(--black); padding: 20px; border-radius: 12px;">
                <h4 style="color: var(--gray-text); margin-bottom: 10px;">Всего заказов</h4>
                <p style="font-size: 32px; font-family: 'Bebas Neue', cursive; color: var(--primary-red);">${totalOrders}</p>
            </div>
            <div style="background: var(--black); padding: 20px; border-radius: 12px;">
                <h4 style="color: var(--gray-text); margin-bottom: 10px;">Общая сумма</h4>
                <p style="font-size: 32px; font-family: 'Bebas Neue', cursive; color: var(--primary-red);">${totalSales.toLocaleString('ru-RU')}₽</p>
            </div>
        </div>
        <div style="max-height: 400px; overflow-y: auto;">
            ${salesData.map(sale => `
                <div style="background: var(--black); padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                    <p><strong>${sale.fullName}</strong> - ${sale.total}₽</p>
                    <p style="font-size: 12px; color: var(--gray-text);">${new Date(sale.date).toLocaleString('ru-RU')}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    // Список товаров
    const allProducts = [...products.jeans, ...products.zipHoodie];
    productsContainer.innerHTML = allProducts.map(p => `
        <div style="background: var(--black); padding: 15px; border-radius: 8px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <p><strong>${p.name}</strong></p>
                <p style="color: var(--primary-red);">${p.price}₽</p>
            </div>
        </div>
    `).join('');
}

// Добавляем анимации в CSS через JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Глобальные функции для использования в HTML
window.openProductModal = openProductModal;
window.removeFromCart = removeFromCart;
