// Функциональность страницы корзины
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.cart-page')) {
        initCartPage();
    }
});

function initCartPage() {
    loadCartItems();
    initCheckout();
}

// Загрузка товаров в корзине
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItemsContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
        updateCartSummary(0, 0);
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (checkoutBtn) checkoutBtn.disabled = false;
    
    // Используем единую функцию получения товаров
    const products = getProducts();
    
    let cartHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const product = products.find(p => p.id == item.id);
        if (product) {
            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;
            
            cartHTML += `
                <div class="cart-item" data-product-id="${product.id}">
                    <div class="cart-item-image-container">
                        <img src="${product.image}" alt="${product.name}" class="cart-item-image" onerror="handleCartImageError(this)">
                    </div>
                    <div class="cart-item-details">
                        <h3>${product.name}</h3>
                        <div class="cart-item-price">${formatPrice(product.price)} ₽</div>
                    </div>
                    <div class="cart-item-quantity">
                        <div class="quantity-controls">
                            <button class="quantity-btn decrease-quantity" data-product-id="${product.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase-quantity" data-product-id="${product.id}">+</button>
                        </div>
                    </div>
                    <div class="cart-item-total">
                        <div class="item-total">${formatPrice(itemTotal)} ₽</div>
                        <button class="remove-btn" data-product-id="${product.id}" aria-label="Удалить товар">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    
    // Добавляем обработчики событий
    addCartEventListeners();
    updateCartSummary(subtotal, calculateDelivery(subtotal));
}

// Обработка ошибок изображений в корзине
function handleCartImageError(img) {
    const container = img.closest('.cart-item-image-container');
    if (container) {
        container.innerHTML = `
            <div class="cart-image-placeholder">
                <i class="fas fa-paw"></i>
            </div>
        `;
    }
}

// Добавляем стили для корзины
const cartStyles = document.createElement('style');
cartStyles.textContent = `
    .cart-item-image-container {
        width: 100px;
        height: 100px;
        background: var(--secondary-color);
        border-radius: var(--border-radius);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .cart-image-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--accent-color);
        background: var(--primary-color);
    }
    
    .cart-image-placeholder i {
        font-size: 2rem;
    }
`;
document.head.appendChild(cartStyles);

    
    // Получаем информацию о товарах (в реальном приложении - запрос к API)
    const products = getProductsInfo();
    
    let cartHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const product = products.find(p => p.id == item.id);
        if (product) {
            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;
            
            cartHTML += `
                <div class="cart-item" data-product-id="${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="cart-item-image" onerror="this.src='images/placeholder-product.jpg'">
                    <div class="cart-item-details">
                        <h3>${product.name}</h3>
                        <div class="cart-item-price">${formatPrice(product.price)} ₽</div>
                    </div>
                    <div class="cart-item-quantity">
                        <div class="quantity-controls">
                            <button class="quantity-btn decrease-quantity" data-product-id="${product.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase-quantity" data-product-id="${product.id}">+</button>
                        </div>
                    </div>
                    <div class="cart-item-total">
                        <div class="item-total">${formatPrice(itemTotal)} ₽</div>
                        <button class="remove-btn" data-product-id="${product.id}" aria-label="Удалить товар">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    
    // Добавляем обработчики событий
    addCartEventListeners();
    updateCartSummary(subtotal, calculateDelivery(subtotal));

// Добавление обработчиков событий для корзины
function addCartEventListeners() {
    // Увеличение количества
    document.querySelectorAll('.increase-quantity').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            updateCartQuantity(productId, 1);
        });
    });
    
    // Уменьшение количества
    document.querySelectorAll('.decrease-quantity').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            updateCartQuantity(productId, -1);
        });
    });
    
    // Удаление товара
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            removeFromCart(productId);
        });
    });
}

// Обновление количества товара
function updateCartQuantity(productId, change) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id == productId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
    }
}

// Удаление товара из корзины
function removeFromCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const updatedCart = cart.filter(item => item.id != productId);
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    loadCartItems();
    updateCartCount();
    
    showNotification('Товар удален из корзины', 'info');
}

// Обновление итоговой суммы
function updateCartSummary(subtotal, delivery) {
    const total = subtotal + delivery;
    
    document.getElementById('subtotal').textContent = `${formatPrice(subtotal)} ₽`;
    document.getElementById('delivery').textContent = `${formatPrice(delivery)} ₽`;
    document.getElementById('total').textContent = `${formatPrice(total)} ₽`;
}

// Расчет стоимости доставки
function calculateDelivery(subtotal) {
    if (subtotal === 0) return 0;
    if (subtotal >= 2000) return 0; // Бесплатная доставка от 2000 ₽
    return 300; // Стандартная стоимость доставки
}

// Получение информации о товарах (заглушка)
function getProductsInfo() {
    return [
        {
            id: 1,
            name: "Лакомство для кошек 'Мурлыка'",
            price: 299,
            image: "images/products/cat-treat-1.jpg"
        },
        {
            id: 2,
            name: "Корм для собак 'Верный друг'",
            price: 899,
            image: "images/products/dog-food-1.jpg"
        },
        {
            id: 3,
            name: "Лакомство для грызунов 'Зубастик'",
            price: 199,
            image: "images/products/rodent-treat-1.jpg"
        },
        {
            id: 4,
            name: "Корм для птиц 'Певчий'",
            price: 349,
            image: "images/products/bird-food-1.jpg"
        },
        {
            id: 5,
            name: "Корм для кошек 'Нежный'",
            price: 649,
            image: "images/products/cat-food-1.jpg"
        },
        {
            id: 6,
            name: "Лакомство для собак 'Радость'",
            price: 399,
            image: "images/products/dog-treat-1.jpg"
        }
    ];
}

// Инициализация оформления заказа
function initCheckout() {
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const cancelOrder = document.getElementById('cancel-order');
    const checkoutForm = document.getElementById('checkout-form');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (!this.disabled) {
                openModal('checkout-modal');
            }
        });
    }
    
    if (cancelOrder) {
        cancelOrder.addEventListener('click', function() {
            closeModal('checkout-modal');
        });
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processOrder();
        });
    }
}

// Обработка заказа
function processOrder() {
    const form = document.getElementById('checkout-form');
    const formData = new FormData(form);
    
    // Валидация формы
    if (!validateCheckoutForm(formData)) {
        return;
    }
    
    // Сбор данных заказа
    const order = {
        customer: {
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            address: formData.get('address'),
            comment: formData.get('comment')
        },
        items: JSON.parse(localStorage.getItem('cart')) || [],
        total: calculateOrderTotal(),
        orderDate: new Date().toISOString(),
        orderId: generateOrderId()
    };
    
    // В реальном приложении здесь был бы запрос к API
    console.log('Order submitted:', order);
    
    // Показываем подтверждение
    showOrderConfirmation(order);
    
    // Очищаем корзину
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartCount();
    
    // Закрываем модальное окно
    closeModal('checkout-modal');
}

// Валидация формы оформления заказа
function validateCheckoutForm(formData) {
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const address = formData.get('address');
    
    if (!name || name.trim().length < 2) {
        showNotification('Пожалуйста, введите корректное имя', 'error');
        return false;
    }
    
    if (!phone || !isValidPhone(phone)) {
        showNotification('Пожалуйста, введите корректный номер телефона', 'error');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showNotification('Пожалуйста, введите корректный email', 'error');
        return false;
    }
    
    if (!address || address.trim().length < 10) {
        showNotification('Пожалуйста, введите полный адрес доставки', 'error');
        return false;
    }
    
    return true;
}

// Валидация телефона
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[78][-\s]?\(?\d{3}\)?[-\s]?\d{3}[-\s]?\d{2}[-\s]?\d{2}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Валидация email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Расчет общей суммы заказа
function calculateOrderTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const products = getProductsInfo();
    
    let subtotal = 0;
    cart.forEach(item => {
        const product = products.find(p => p.id == item.id);
        if (product) {
            subtotal += product.price * item.quantity;
        }
    });
    
    const delivery = calculateDelivery(subtotal);
    return subtotal + delivery;
}

// Генерация ID заказа
function generateOrderId() {
    return 'FC' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

// Показ подтверждения заказа
function showOrderConfirmation(order) {
    const confirmationHTML = `
        <div class="order-confirmation">
            <i class="fas fa-check-circle"></i>
            <h2>Заказ успешно оформлен!</h2>
            <div class="order-details">
                <p><strong>Номер заказа:</strong> ${order.orderId}</p>
                <p><strong>Итого:</strong> ${formatPrice(order.total)} ₽</p>
                <p><strong>Адрес доставки:</strong> ${order.customer.address}</p>
            </div>
            <p>Мы свяжемся с вами в ближайшее время для подтверждения заказа.</p>
            <div class="confirmation-actions">
                <a href="catalog.html" class="btn btn-primary">Продолжить покупки</a>
            </div>
        </div>
    `;
    
    // Создаем модальное окно подтверждения
    const confirmationModal = document.createElement('div');
    confirmationModal.id = 'confirmation-modal';
    confirmationModal.className = 'modal';
    confirmationModal.style.display = 'block';
    confirmationModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Заказ принят</h2>
                <button class="modal-close" onclick="closeModal('confirmation-modal')">&times;</button>
            </div>
            <div class="modal-body">
                ${confirmationHTML}
            </div>
        </div>
    `;
    
    document.body.appendChild(confirmationModal);
    
    // Автоматическое закрытие через 10 секунд
    setTimeout(() => {
        if (document.getElementById('confirmation-modal')) {
            closeModal('confirmation-modal');
        }
    }, 10000);
}

// Добавляем стили для подтверждения заказа
const confirmationStyles = document.createElement('style');
confirmationStyles.textContent = `
    .order-confirmation {
        text-align: center;
        padding: 2rem;
    }
    
    .order-confirmation i {
        font-size: 4rem;
        color: #00C851;
        margin-bottom: 1rem;
    }
    
    .order-confirmation h2 {
        margin-bottom: 1.5rem;
        color: var(--dark-color);
    }
    
    .order-details {
        background: var(--secondary-color);
        padding: 1.5rem;
        border-radius: var(--border-radius);
        margin: 1.5rem 0;
        text-align: left;
    }
    
    .order-details p {
        margin-bottom: 0.5rem;
    }
    
    .confirmation-actions {
        margin-top: 2rem;
    }
`;
document.head.appendChild(confirmationStyles);