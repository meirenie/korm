// Основной JavaScript файл
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация мобильного меню
    initMobileMenu();
    
    // Загрузка популярных товаров
    loadPopularProducts();
    
    // Инициализация корзины
    initCart();
    
    // Инициализация анимаций при скролле
    initScrollAnimations();
});

// Мобильное меню
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuBtn.classList.remove('active');
            });
        });
    }
}

// Загрузка популярных товаров
function loadPopularProducts() {
    const productsContainer = document.getElementById('popular-products');
    
    if (!productsContainer) return;
    
    const products = getProducts().slice(0, 4); // Берем первые 4 товара
    
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card animate-fade-in">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="handleImageError(this)">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${formatPrice(product.price)} ₽</div>
                <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                    В корзину
                </button>
            </div>
        </div>
    `).join('');
    
    // Добавление обработчиков для кнопок корзины
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            addToCart(productId);
        });
    });
}

// Обработка ошибок загрузки изображений
function handleImageError(img) {
    // Создаем красивый placeholder
    const container = img.closest('.product-image-container');
    if (container) {
        container.innerHTML = `
            <div class="product-image-placeholder">
                <i class="fas fa-paw"></i>
                <span>Fluffy Chef</span>
            </div>
        `;
    }
}

// Функции корзины
function initCart() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    updateCartCount();
}

function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Анимация добавления в корзину
    showAddToCartAnimation();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

function showAddToCartAnimation() {
    // Создаем элемент для анимации
    const animation = document.createElement('div');
    animation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--accent-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--border-radius);
        z-index: 1000;
        animation: fadeInOut 2s ease-in-out;
        font-weight: bold;
    `;
    animation.textContent = 'Товар добавлен в корзину!';
    
    document.body.appendChild(animation);
    
    setTimeout(() => {
        if (document.body.contains(animation)) {
            document.body.removeChild(animation);
        }
    }, 2000);
}

// Анимации при скролле
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами с анимациями
    document.querySelectorAll('.animate-fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Утилиты
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price);
}

// Получение всех товаров
function getProducts() {
    return [
        {
            id: 1,
            name: "Лакомство для кошек 'Мурлыка'",
            price: 299,
            image: "images/myr1.png",
            animal: "cat",
            type: "treat",
            description: "Вкусное и полезное лакомство для вашей кошки",
            badge: "Хит"
        },
        {
            id: 2,
            name: "Корм для собак 'Верный друг'",
            price: 899,
            image: "images/friend1.png",
            animal: "dog",
            type: "food",
            description: "Сбалансированный корм для взрослых собак",
            badge: "Новинка"
        },
        {
            id: 3,
            name: "Лакомство для грызунов 'Зубастик'",
            price: 199,
            image: "images/zubastik.png",
            animal: "rodent",
            type: "treat",
            description: "Полезное лакомство для стачивания зубов",
            badge: "-20%"
        },
        {
            id: 4,
            name: "Корм для птиц 'Певчий'",
            price: 349,
            image: "images/pev4i.png",
            animal: "bird",
            type: "food",
            description: "Смесь зерен для здоровья и красоты оперения"
        },
        {
            id: 5,
            name: "Корм для кошек 'Нежный'",
            price: 649,
            image: "images/kormne.png",
            animal: "cat",
            type: "food",
            description: "Полнорационный корм для кошек всех пород"
        },
        {
            id: 6,
            name: "Лакомство для собак 'Радость'",
            price: 399,
            image: "images/rad.png",
            animal: "dog",
            type: "treat",
            description: "Вкусное лакомство для дрессировки"
        },
        {
            id: 7,
            name: "Корм для хомяков 'Бегунок'",
            price: 249,
            image: "images/beg.png",
            animal: "rodent",
            type: "food",
            description: "Сбалансированное питание для хомяков"
        },
        {
            id: 8,
            name: "Лакомство для попугаев 'Говорун'",
            price: 179,
            image: "images/govoryn.png",
            animal: "bird",
            type: "treat",
            description: "Вкусное лакомство для вашего попугая"
        }
    ];
}

// Добавляем стили для анимации и placeholder
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
    
    .product-image-container {
        position: relative;
        width: 100%;
        height: 200px;
        overflow: hidden;
        background: var(--secondary-color);
    }
    
    .product-image-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--accent-color);
        background: var(--primary-color);
    }
    
    .product-image-placeholder i {
        font-size: 3rem;
        margin-bottom: 0.5rem;
    }
    
    .product-image-placeholder span {
        font-size: 0.9rem;
        font-weight: bold;
    }
    
    .product-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: var(--accent-color);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: bold;
    }
`;
document.head.appendChild(style);