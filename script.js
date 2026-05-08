const products = [
    { id: 1, category: "laptop", name: "Macbook Air M2", price: 25000, description: "Apple M2 çip ile güçlendirilmiş, ultra ince tasarım.", image: "resimler/airm2.jpg", rating: 4.8, reviewCount: 128, dummyReviews: ["Şarjı inanılmaz gidiyor."] },
    { id: 2, category: "laptop", name: "Macbook Air M3", price: 32000, description: "En yeni M3 çip ile maksimum performans.", image: "resimler/airm3.jpg", rating: 4.9, reviewCount: 54, dummyReviews: ["M2'den daha hızlı."] },
    { id: 3, category: "saat", name: "Dijital Saat", price: 12000, description: "Sağlık takibi ve bildirimler.", image: "resimler/applewatch.jpg", rating: 4.5, reviewCount: 210, dummyReviews: ["Kordonu çok rahat.", "Sanki bileiğimde yokmuş gibi"] },
    { id: 4, category: "aksesuar", name: "Asus Webcam", price: 3500, description: "4K netliğinde video konferans.", image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88, dummyReviews: ["Görüntü kalitesi net."] },
    { id: 5, category: "aksesuar", name: "Asus Webcam", price: 3500, image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88, dummyReviews: ["Başarılı."] },
    { id: 6, category: "aksesuar", name: "Asus Webcam", price: 350, image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88, dummyReviews: ["Ekonomik."] },
    { id: 7, category: "aksesuar", name: "Asus Webcam", price: 3500, image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88, dummyReviews: ["Başarılı."] },
    { id: 99, category: "telefon", name: "Samsung Galaxy S24+", price: 119999, description: "Yapay zeka destekli.", image: "resimler/s26+.jpg", rating: 5.0, reviewCount: 450, dummyReviews: ["Harika ötesi."] }
];

let cart = JSON.parse(localStorage.getItem('myCart')) || [];
let activeCategory = "tümü";

window.onpopstate = (e) => {
    if (e.state) renderPage(e.state.page, e.state.id, false);
    else renderPage('home', null, false);
};

function showPage(pageName, productId = null) {
    history.pushState({ page: pageName, id: productId }, "");
    renderPage(pageName, productId);
}

function renderPage(pageName, productId, scroll = true) {
    const container = document.getElementById('product-container');
    container.innerHTML = "";
    container.className = "min-h-screen max-w-7xl mx-auto px-4 lg:px-8"; // Temizlik

    if (pageName === 'home') renderHome();
    else if (pageName === 'detail') renderDetail(productId);
    else if (pageName === 'cart') renderCart();
    else if (pageName === 'profile') renderProfile();

    if (scroll) window.scrollTo(0, 0);
    updateCartBadge();
}

function renderHome() {
    const container = document.getElementById('product-container');
    
    // 1. BANNER (Geri Sayım/Fırsat)
    const heroHTML = `
    <div onclick="showPage('detail', 99)" class="my-6 bg-gradient-to-tr from-accent-navy to-blue-500 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl cursor-pointer active:scale-95 transition-transform overflow-hidden relative">
        <div class="z-10 relative">
            <span class="bg-yellow-400 text-accent-navy text-[10px] font-black px-2 py-1 rounded-full uppercase">Günün Fırsat Ürünü</span>
            <h2 class="text-xl text-white underline font-bold mt-2">Samsung Galaxy S24+</h2>
            <div class="mt-2 flex items-baseline gap-2">
                <span class="text-red-500 line-through text-xs">130.000 ₺</span>
                <span class="text-2xl font-black text-green-300">119.999 ₺</span>
            </div>
        </div>
        <img src="resimler/s26+.jpg" class="w-24 h-24 object-contain drop-shadow-2xl z-10">
        <div class="absolute right-[-10px] top-[-10px] w-32 h-32 bg-white/10 rounded-full"></div>
    </div>`;

    // 2. KATEGORİLER
    const categories = ["tümü", "laptop", "saat", "aksesuar", "telefon"];
    const filterHTML = `
        <div class="flex gap-2 overflow-x-auto pb-6 no-scrollbar">
            ${categories.map(cat => `
                <button onclick="setCategory('${cat}')" class="px-6 py-2 rounded-2xl text-[11px] font-bold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-accent-navy text-white' : 'bg-white text-slate-500 border border-slate-100 shadow-sm'}">
                    ${cat.toUpperCase()}
                </button>
            `).join('')}
        </div>`;

    // 3. ÜRÜN GRİDİ (Burası asıl çözüm!)
    const gridContainer = document.createElement('div');
    gridContainer.className = "grid grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in pb-10";
    
    const filteredProducts = activeCategory === "tümü" ? products : products.filter(p => p.category === activeCategory);

    filteredProducts.forEach(product => {
        gridContainer.innerHTML += `
            <div class="bg-card-blue rounded-3xl p-3 shadow-sm relative flex flex-col border border-blue-50">
                <div onclick="showPage('detail', ${product.id})" class="bg-white rounded-2xl aspect-square flex items-center justify-center p-4 mb-3 cursor-pointer">
                    <img src="${product.image}" class="max-w-full max-h-full object-contain hover:scale-105 transition-transform">
                </div>
                <div class="px-1 pr-10">
                    <h3 class="text-slate-700 font-semibold text-[11px] truncate">${product.name}</h3>
                    <div class="flex items-center text-[9px] text-yellow-500 mt-0.5">
                        ★ ${product.rating} <span class="text-slate-400 ml-1">(${product.reviewCount})</span>
                    </div>
                    <p class="text-accent-navy font-black text-sm mt-1">${product.price.toLocaleString('tr-TR')} ₺</p>
                </div>
                <button onclick="addToCart(${product.id})" class="absolute bottom-3 right-3 bg-accent-navy text-white w-9 h-9 rounded-xl shadow-lg flex items-center justify-center active:scale-90 transition-transform">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
                </button>
            </div>`;
    });

    container.innerHTML = heroHTML + filterHTML;
    container.appendChild(gridContainer);
}

function setCategory(cat) {
    activeCategory = cat;
    renderPage('home', null, false);
}

// Detay, Sepet ve Profil fonksiyonları (önceki kodunla aynı, sadece className temizlendi)
function renderDetail(id) {
    const product = products.find(p => p.id === id);
    const container = document.getElementById('product-container');
    
    // Konteynırı temizle ve detay sayfası stilini ver
    container.className = "min-h-screen max-w-4xl mx-auto px-4 py-8 animate-fade-in";
    
    container.innerHTML = `
        <div class="flex items-center justify-between mb-8">
            <button onclick="history.back()" class="flex items-center gap-2 text-accent-navy font-bold hover:opacity-70 transition-opacity">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                Geri Dön
            </button>
            <span class="text-slate-400 font-medium text-sm">Ürün Detayı</span>
            <div class="w-10"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 md:p-10 rounded-[40px] shadow-sm border border-slate-100">
            <div class="bg-slate-50 rounded-[32px] flex items-center justify-center p-8 aspect-square">
                <img src="${product.image}" class="max-w-full max-h-full object-contain drop-shadow-2xl">
            </div>

            <div class="flex flex-col justify-center">
                <span class="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">${product.category}</span>
                <h2 class="text-3xl font-black text-slate-800 leading-tight">${product.name}</h2>
                
                <div class="flex items-center gap-4 mt-4 mb-6">
                    <div class="flex items-center text-yellow-500 text-sm font-bold bg-yellow-50 px-3 py-1 rounded-full">
                        ★ ${product.rating}
                    </div>
                    <span class="text-slate-400 text-sm font-medium">${product.reviewCount} Değerlendirme</span>
                </div>

                <div class="text-4xl font-black text-accent-navy mb-8">
                    ${product.price.toLocaleString('tr-TR')} <span class="text-lg">₺</span>
                </div>

                <p class="text-slate-500 text-sm leading-relaxed mb-10">
                    ${product.description}
                </p>

                <button onclick="addToCart(${product.id})" class="w-full bg-accent-navy text-white py-5 rounded-2xl font-bold shadow-2xl shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center gap-3">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                    SEPETE EKLE
                </button>
            </div>
        </div>

        <div class="mt-12">
            <h3 class="text-xl font-black text-slate-800 mb-6 px-4">Müşteri Yorumları</h3>
            <div class="space-y-4">
                ${product.dummyReviews.map(review => `
                    <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div class="flex items-center gap-2 mb-3">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-accent-navy font-bold text-xs">K</div>
                            <span class="font-bold text-sm text-slate-700">Kullanıcı</span>
                            <div class="flex text-yellow-400 text-[10px] ml-auto">★★★★★</div>
                        </div>
                        <p class="text-slate-500 text-sm">${review}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderCart() {
    const container = document.getElementById('product-container');
    if (cart.length === 0) {
        container.innerHTML = `<div class="py-20 text-center text-slate-400 font-bold">Sepetiniz Boş</div>`;
        return;
    }
    const araToplam = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    const kargo = araToplam < 1000 ? 79.99 : 0;
    container.innerHTML = `
        <div class="max-w-2xl mx-auto py-6 animate-fade-in">
            <h2 class="text-2xl font-black text-slate-800 mb-6">Sepetim</h2>
            <div class="space-y-4">
                ${cart.map((item, index) => `
                    <div class="bg-white p-4 rounded-2xl flex items-center shadow-sm border border-slate-100">
                        <img src="${item.image}" class="w-16 h-16 object-contain" onclick="showPage('detail', ${item.id})">
                        <div class="ml-4 flex-grow">
                            <h4 class="font-bold text-slate-800 text-xs">${item.name}</h4>
                            <p class="text-accent-navy font-bold text-sm">${item.price.toLocaleString('tr-TR')} ₺</p>
                            <div class="flex items-center mt-2 space-x-3">
                                <button onclick="changeQuantity(${index}, -1)" class="w-7 h-7 bg-slate-100 rounded-lg font-bold">-</button>
                                <span class="text-sm font-bold">${item.quantity}</span>
                                <button onclick="changeQuantity(${index}, 1)" class="w-7 h-7 bg-slate-100 rounded-lg font-bold">+</button>
                            </div>
                        </div>
                        <button onclick="removeFromCart(${index})" class="text-red-400"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                    </div>`).join('')}
            </div>
            <div class="mt-8 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                <div class="flex justify-between mb-2"><span>Ara Toplam:</span> <b>${araToplam.toLocaleString('tr-TR')} ₺</b></div>
                <div class="flex justify-between mb-4"><span>Kargo:</span> <b class="${kargo === 0 ? 'text-green-500' : ''}">${kargo === 0 ? 'Bedava' : kargo + ' ₺'}</b></div>
                <div class="border-t pt-4 flex justify-between items-center text-xl font-black text-accent-navy"><span>Toplam:</span> <span>${(araToplam + kargo).toLocaleString('tr-TR')} ₺</span></div>
                <button onclick="checkout()" class="w-full bg-accent-navy text-white py-4 rounded-2xl font-bold mt-6 shadow-lg">SİPARİŞİ ONAYLA</button>
            </div>
        </div>`;
}

// Yardımcı fonksiyonlar (AddToCart, SaveCart vb. senin eski kodunla aynı kalabilir)
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    showToast(`${product.name} eklendi!`);
}

function saveCart() {
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    if(document.getElementById('cart-count-nav')) document.getElementById('cart-count-nav').innerText = count;
    if(document.getElementById('cart-count-footer')) document.getElementById('cart-count-footer').innerText = count;
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) cart.splice(index, 1);
    saveCart();
    renderPage('cart', null, false);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderPage('cart', null, false);
}

function showToast(msg) {
    const t = document.createElement('div');
    t.className = "fixed top-20 right-4 bg-accent-navy text-white px-6 py-3 rounded-xl shadow-2xl z-[100] text-[10px] font-bold animate-fade-in";
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
}

function checkout() {
    const container = document.getElementById('product-container');
    container.innerHTML = `<div class="flex items-center justify-center py-40 font-bold">Sipariş Alındı!</div>`;
    cart = [];
    saveCart();
    setTimeout(() => showPage('home'), 2000);
}

function renderProfile() {
    document.getElementById('product-container').innerHTML = `<div class="p-10 text-center font-bold text-accent-navy">Profil Sayfası (Yakında)</div>`;
}

renderPage('home');