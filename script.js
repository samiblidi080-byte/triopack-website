// --- إدارة السلة ---
let cart = JSON.parse(localStorage.getItem('triopack_cart')) || [];

// تحديث شكل السلة في الأعلى
function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    if(badge) badge.innerText = cart.length;
    
    const cartList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');
    if(!cartList) return;

    if (cart.length === 0) {
        cartList.innerHTML = '<p style="text-align:center; color:#777;">السلة فارغة</p>';
        if(cartTotal) cartTotal.innerText = 'الإجمالي: 0 منتج';
    } else {
        cartList.innerHTML = '';
        cart.forEach((item, index) => {
            cartList.innerHTML += `
                <div class="cart-item">
                    <!-- عرض صورة المنتج داخل السلة -->
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60?text=No+Img'">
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

// إضافة منتج للسلة
function addToCart(id) {
    const name = `منتج ${id}`;
    const image = `images/${id}.jpg`;
    
    // التحقق إذا كان المنتج موجوداً بالفعل
    if (!cart.some(item => item.id === id)) {
        cart.push({ id, name, image });
        localStorage.setItem('triopack_cart', JSON.stringify(cart));
        updateCartUI();
        alert(`تمت إضافة ${name} إلى السلة!`);
    } else {
        alert('هذا المنتج موجود بالفعل في السلة.');
    }
}

// حذف منتج من السلة
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('triopack_cart', JSON.stringify(cart));
    updateCartUI();
}

// فتح وإغلاق السلة
function openCart() { document.getElementById('cartModal').classList.add('active'); }
function closeCart() { document.getElementById('cartModal').classList.remove('active'); }

// إتمام الطلب (الذهاب لصفحة الاتصال)
function checkout() {
    if (cart.length === 0) {
        alert('السلة فارغة! أضف منتجات أولاً.');
        return;
    }
    window.location.href = 'contact.html';
}

// الطلب المباشر (إضافة منتج واحد فقط للسلة والانتقال للطلب)
function buyNow(id) {
    const name = `منتج ${id}`;
    const image = `images/${id}.jpg`;
    cart = [{ id, name, image }]; 
    localStorage.setItem('triopack_cart', JSON.stringify(cart));
    window.location.href = 'contact.html';
}

// --- توليد المنتجات العشرة ---
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('productsGrid');
    if (grid) {
        for (let i = 1; i <= 10; i++) {
            grid.innerHTML += `
                <article class="product-card">
                    <div class="product-image">
                        <img src="images/${i}.jpg" alt="منتج ${i}" loading="lazy" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='https://via.placeholder.com/300x240?text=صورة+المنتج+${i}'">
                    </div>
                    <div class="product-info">
                        <h3>منتج ${i}</h3>
                        <p>وصف المنتج رقم ${i}. يمكنك تغيير هذا النص لاحقاً.</p>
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

// --- قائمة الجوال ---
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
