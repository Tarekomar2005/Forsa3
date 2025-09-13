// Product data
const products = [
    {
        id: 1,
        name: "خاتم كريستال فاخر",
        price: "450 جنيه",
        image: "https://images.unsplash.com/photo-1611648666025-4c1e979f3b39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "خواتم"
    },
    {
        id: 2,
        name: "عقدة كريستال لامعة",
        price: "320 جنيه",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "أعقاد"
    },
    {
        id: 3,
        name: "سوار كريستال أنيق",
        price: "280 جنيه",
        image: "https://images.unsplash.com/photo-1611648666997-9b4a273024fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "أساور"
    },
    {
        id: 4,
        name: "ساعة يد فاخرة",
        price: "650 جنيه",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "ساعات"
    },
    {
        id: 5,
        name: "نظارة شمسية ستايل",
        price: "380 جنيه",
        image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "نظارات"
    },
    {
        id: 6,
        name: "خاتم فاخر بحجر كريستال",
        price: "420 جنيه",
        image: "https://images.unsplash.com/photo-1611648666997-9b4a273024fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "خواتم"
    },
    {
        id: 7,
        name: "عقدة سواروفسكي كلاسيكية",
        price: "550 جنيه",
        image: "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "أعقاد"
    },
    {
        id: 8,
        name: "سوار ذهبي بلمعة كريستال",
        price: "390 جنيه",
        image: "https://images.unsplash.com/photo-1611648666997-9b4a273024fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "أساور"
    },
    {
        id: 9,
        name: "ساعة يد رياضية",
        price: "350 جنيه",
        image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "ساعات"
    },
    {
        id: 10,
        name: "نظارة شمسية فاخرة",
        price: "720 جنيه",
        image: "https://images.unsplash.com/photo-1612996766177-9a5d95c9cbdc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "نظارات"
    },
    {
        id: 11,
        name: "خاتم ماسي بتصميم فريد",
        price: "480 جنيه",
        image: "https://images.unsplash.com/photo-1611648666025-4c1e979f3b39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "خواتم"
    },
    {
        id: 12,
        name: "عقدة ماسية ثلاثية الطبقات",
        price: "520 جنيه",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "أعقاد"
    },
    {
        id: 13,
        name: "سوار فاخر بلمعة ماسية",
        price: "620 جنيه",
        image: "https://images.unsplash.com/photo-1611648666997-9b4a273024fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "أساور"
    },
    {
        id: 14,
        name: "ساعة يد ذهبية",
        price: "490 جنيه",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "ساعات"
    },
    {
        id: 15,
        name: "نظارة شمسية بيضاء",
        price: "360 جنيه",
        image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "نظارات"
    },
    {
        id: 16,
        name: "خاتم فضي بتصميم هندسي",
        price: "310 جنيه",
        image: "https://images.unsplash.com/photo-1611648666025-4c1e979f3b39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        category: "خواتم"
    }
];

// Cart array to store selected products
let cart = [];

// Function to add product to cart
function addToCart(product) {
    // Check if product is already in cart
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Update cart count in UI
    updateCartCount();
    
    // Show notification
    showNotification(`${product.name} تمت الإضافة إلى السلة!`);
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to update product quantity in cart
function updateQuantity(productId, change) {
    const product = cart.find(item => item.id === productId);
    
    if (product) {
        product.quantity += change;
        
        if (product.quantity <= 0) {
            removeFromCart(productId);
        } else {
            renderCart();
            // Save cart to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }
}

// Function to update cart count in UI
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

// Function to show notification
function showNotification(message) {
    // Remove any existing notifications
    const existingNotification = document.getElementById('notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.id = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #25D366;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        font-family: 'Tajawal', sans-serif;
        animation: fadeInOut 3s forwards;
    `;
    
    // Add notification to body
    document.body.appendChild(notification);
    
    // Remove notification after animation completes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Function to render products on the page
function renderProducts(productsToShow = products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="empty-cart">لا توجد منتجات في هذا القسم</p>';
        return;
    }
    
    productsToShow.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
                <button class="add-to-cart-btn" onclick='addToCart(${JSON.stringify(product).replace(/'/g, "\\'")})'>
                    <i class="fas fa-shopping-cart"></i> إضافة إلى السلة
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Function to filter products by category
function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter products
    if (category === 'الكل') {
        renderProducts(products);
    } else {
        const filteredProducts = products.filter(product => product.category === category);
        renderProducts(filteredProducts);
    }
}

// Function to render cart items
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        if (cartTotal) cartTotal.textContent = '0 جنيه';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        // Extract numeric price value
        const priceValue = parseInt(item.price.replace(/[^0-9]/g, ''));
        const itemTotal = priceValue * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">${item.price}</p>
                </div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-total">${itemTotal} جنيه</div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    if (cartTotal) {
        cartTotal.textContent = `${total} جنيه`;
    }
}

// Function to generate WhatsApp message
function generateWhatsAppMessage() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const city = document.getElementById('city').value;
    const address = document.getElementById('address').value;
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
    
    if (!name || !phone || !city || !address || !paymentMethod) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return '';
    }
    
    let message = `طلبية جديدة من متجر فرصه:\n\n`;
    message += `الاسم: ${name}\n`;
    message += `رقم الهاتف: ${phone}\n`;
    message += `المحافظة: ${city}\n`;
    message += `العنوان: ${address}\n`;
    message += `طريقة الدفع: ${paymentMethod.value}\n\n`;
    message += `تفاصيل الطلب:\n`;
    
    let total = 0;
    cart.forEach(item => {
        const priceValue = parseInt(item.price.replace(/[^0-9]/g, ''));
        const itemTotal = priceValue * item.quantity;
        total += itemTotal;
        message += `- ${item.name} (${item.quantity} قطعة) - ${itemTotal} جنيه\n`;
    });
    
    message += `\nالإجمالي: ${total} جنيه`;
    
    return encodeURIComponent(message);
}

// Function to submit order
function submitOrder(event) {
    event.preventDefault();
    
    const whatsappMessage = generateWhatsAppMessage();
    if (whatsappMessage) {
        // Clear cart after successful order
        cart = [];
        localStorage.removeItem('cart');
        updateCartCount();
        
        // Redirect to WhatsApp
        window.open(`https://wa.me/201234567890?text=${whatsappMessage}`, '_blank');
        
        // Reset form
        document.getElementById('order-form').reset();
        
        // Show success message
        alert('تم إرسال الطلب بنجاح! سيتم التواصل معك قريباً.');
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Render products on products page
    if (document.getElementById('productsGrid')) {
        renderProducts();
        
        // Add event listeners to filter buttons
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-filter');
                filterProducts(category);
            });
        });
    }
    
    // Render cart on cart page
    if (document.getElementById('cart-items')) {
        renderCart();
        
        // Add event listener to order form
        const orderForm = document.getElementById('order-form');
        if (orderForm) {
            orderForm.addEventListener('submit', submitOrder);
        }
    }
    
    // Render featured products on homepage
    if (document.querySelector('.featured-products .products-grid')) {
        const featuredGrid = document.querySelector('.featured-products .products-grid');
        // Show first 4 products as featured
        const featuredProducts = products.slice(0, 4);
        
        featuredProducts.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.style.animationDelay = `${index * 0.1}s`;
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price}</p>
                    <button class="add-to-cart-btn" onclick='addToCart(${JSON.stringify(product).replace(/'/g, "\\'")})'>
                        <i class="fas fa-shopping-cart"></i> إضافة إلى السلة
                    </button>
                </div>
            `;
            
            featuredGrid.appendChild(productCard);
        });
    }
});