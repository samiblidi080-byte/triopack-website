// ---- إدارة السلة ----
let cart = JSON.parse(localStorage.getItem('triopack_cart')) || [];

function saveCart() {
    localStorage.setItem('triopack_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    if(badge) badge.innerText = cart.length;
    
    const cartList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');
    
    if(!cartList) return; // إذا لم تكن في صفحة المنتجات

    if (cart.length === 0) {
        cartList.innerHTML = '<p style="text-align:center;">السلة فارغة</p>';
        if(cartTotal) cartTotal.innerText = 'الإجمالي: 0 منتج';
    } else {
        cartList.innerHTML = '';
        cart.forEach((item, index) => {
            cartList.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
                </div>
            `;
        });
        if(cartTotal) cartTotal.innerText = `الإجمالي: ${cart.length} منتج`;
    }
}

function addToCart(id) {
    const name = `منتج ${id}`;
    const image = `images/${id}.jpg`;
    
    // التحقق إذا كان المنتج موجوداً بالفعل
    const exists = cart.find(item => item.id === id);
    if (!exists) {
        cart.push({ id, name, image });
        saveCart();
        alert(`تمت إضافة ${name} إلى السلة!`);
    } else {
        alert('هذا المنتج موجود بالفعل في السلة.');
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

function openCart() { document.getElementById('cartModal').classList.add('active'); }
function closeCart() { document.getElementById('cartModal').classList.remove('active'); }

function checkout() {
    if (cart.length === 0) {
        alert('السلة فارغة! أضف منتجات أولاً.');
        return;
    }
    window.location.href = 'contact.html';
}

// الطلب المباشر (بدون سلة)
function buyNow(id) {
    const name = `منتج ${id}`;
    const image = `images/${id}.jpg`;
    // نضع هذا المنتج فقط في السلة ونذهب للطلب
    cart = [{ id, name, image }]; 
    saveCart();
    window.location.href = 'contact.html';
}

// ---- توليد المنتجات العشرة ----
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('productsGrid');
    if (grid) {
        for (let i = 1; i <= 10; i++) {
            grid.innerHTML += `
                <article class="product-card">
                    <div class="product-image">
                        <img src="images/${i}.jpg" alt="منتج ${i}" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
                    </div>
                    <div class="product-info">
                        <h3>منتج ${i}</h3>
                        <p>وصف تجريبي للمنتج رقم ${i}. يمكنك تغييره لاحقاً من الكود.</p>
                        <div class="product-actions" style="flex-direction: column; gap: 8px;">
                            <button class="btn btn-primary btn-sm" onclick="buyNow(${i})" style="width:100%;">اطلب الآن مباشرة</button>
                            <button class="btn btn-outline btn-sm" onclick="addToCart(${i})" style="width:100%;"><i class="fas fa-cart-plus"></i> أضف إلى السلة</button>
                        </div>
                    </div>
                </article>
            `;
        }
    }
    updateCartUI();
});

// ---- كود القائمة الجانبية (من الكود القديم) ----
document.addEventListener('DOMContentLoaded', function () {
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            var icon = mobileMenuBtn.querySelector('i');
            if (icon) { icon.classList.toggle('fa-bars'); icon.classList.toggle('fa-times'); }
        });
    }
});
