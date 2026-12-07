document.addEventListener('DOMContentLoaded', function () {
    // قائمة الجوال
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            var icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // نموذج الطلب
    var orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = document.getElementById('name').value.trim();
            var phone = document.getElementById('phone').value.trim();
            var product = document.getElementById('product').value;
            var message = document.getElementById('message').value.trim();

            if (!name || !phone || !product) {
                alert('يرجى ملء جميع الحقول المطلوبة.');
                return;
            }

            var orderText = 'مرحبًا Trio Pack،\n\n' +
                'الاسم: ' + name + '\n' +
                'الهاتف: ' + phone + '\n' +
                'المنتج: ' + product + '\n' +
                'تفاصيل: ' + (message || 'لا توجد');

            var messengerUrl = 'https://m.me/61595566723698?text=' + encodeURIComponent(orderText);
            window.open(messengerUrl, '_blank');
            this.reset();
            alert('تم تجهيز طلبك! سيتم تحويلك إلى Messenger.');
        });
    }
});