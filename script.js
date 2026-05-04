// --- 1. Verilerin veritabanı yerine js listesinden çekiyoruz
// idler sepete eklenirken aynı ürünü eklenmemesini sağlar yani id sayesinde sepet işlemelri yürüyor
const products = [
    { 
        id: 1, category: "laptop", name: "Macbook Air M2", price: 25000, 
        description: "Apple M2 çip ile güçlendirilmiş, ultra ince tasarım.", 
        image: "resimler/airm2.jpg", rating: 4.8, reviewCount: 128,
        dummyReviews: ["Şarjı inanılmaz gidiyor.", "Tasarımı çok şık.", "Ekran kalitesi harika."]
    },
    { 
        id: 2, category: "laptop", name: "Macbook Air M3", price: 32000, 
        description: "En yeni M3 çip ile maksimum performans.", 
        image: "resimler/airm3.jpg", rating: 4.9, reviewCount: 54,
        dummyReviews: ["M2'den daha hızlı.", "Render performansı çok iyi."]
    },
    { 
        id: 3, category: "saat", name: "Dijital Saat", price: 12000, 
        description: "Sağlık takibi ve bildirimler için mükemmel.", 
        image: "resimler/applewatch.jpg", rating: 4.5, reviewCount: 210,
        dummyReviews: ["Kordonu çok rahat.", "Pil ömrü idare eder."]
    },
    { 
        id: 4, category: "aksesuar", name: "Asus Webcam", price: 3500, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    { 
        id: 5, category: "aksesuar", name: "Asus Webcam", price: 3500, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    { 
        id: 6, category: "aksesuar", name: "Asus Webcam", price: 350, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    { 
        id: 7, category: "aksesuar", name: "Asus Webcam", price: 3500, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    { 
        id: 8, category: "aksesuar", name: "Asus Webcam", price: 3500, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    { 
        id: 8, category: "aksesuar", name: "Asus Webcam", price: 3500, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    { 
        id: 8, category: "telefon", name: "Asus Webcam", price: 3500, 
        description: "4K netliğinde video konferans deneyimi.", 
        image: "resimler/asuswebcam.jpg", rating: 4.2, reviewCount: 88,
        dummyReviews: ["Görüntü kalitesi net.", "Mikrofonu başarılı."]
    },
    {
        id: 99, category: "phone", name: "Samsung Galaxy S24+", price: 119999, 
        description: "Yapay zeka destekli en güçlü Samsung deneyimi.", 
        image: "resimler/s26+.jpg", rating: 5.0, reviewCount: 450,
        dummyReviews: ["Harika ötesi.", "Kamerası zoom yaparken bozmuyor."]
    }
];

// --- 2. DEĞİŞKENLER ---
let cart = JSON.parse(localStorage.getItem('myCart')) || [];
let activeCategory = "tümü"; // açılınca gelen sayfa tümü seçeneğidir

// --- 3. NAVİGASYON ---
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

    if (pageName === 'home') renderHome();
    else if (pageName === 'detail') renderDetail(productId);
    else if (pageName === 'cart') renderCart();
    else if (pageName === 'profile') renderProfile();

    if (scroll) window.scrollTo(0, 0);
    updateCartBadge();
}

// --- 4. ANA SAYFA ---
function renderHome() {
    const container = document.getElementById('product-container');
    
    // GÜNÜN FIRSATI (Dokunulmadı, sadece görsel iyileştirme)
const heroHTML = `
    <div onclick="showPage('detail', 99)" class="m-4 bg-gradient-to-br from-accent-navy to-blue-600 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl relative overflow-hidden cursor-pointer active:scale-95 transition-transform">
        <div class="z-10 relative">
            <span class="bg-yellow-400 text-accent-navy text-[10px] font-black px-2 py-1 rounded-full uppercase">Günün Fırsatı</span>
            <h2 class="text-xl font-bold mt-2">Samsung Galaxy S24+</h2>
            <div class="mt-2 flex items-baseline gap-2">
                <span class="text-red-300 line-through text-xs">130.000 ₺</span>
                <span class="text-2xl font-black text-green-300">119.999 ₺</span>
            </div>
        </div>
        <img src="https://images.samsung.com/is/image/samsung/p6pim/tr/2401/gallery/tr-galaxy-s24-s926-sm-s926bzaptur-539324683" 
             class="w-24 h-24 object-contain drop-shadow-2xl z-10" alt="S24+">
        <div class="absolute right-[-10px] top-[-10px] w-32 h-32 bg-white/10 rounded-full"></div>
    </div>
`;

    const categories = ["tümü", "laptop", "saat", "aksesuar", "telefon"];
    const filterHTML = `
        <div class="flex gap-2 overflow-x-auto px-4 pb-4 no-scrollbar">
            ${categories.map(cat => `
                <button onclick="setCategory('${cat}')" class="px-5 py-2 rounded-2xl text-[11px] font-bold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-accent-navy text-white' : 'bg-white text-slate-500 border border-slate-100'}">
                    ${cat.toUpperCase()}
                </button>
            `).join('')}
        </div>
    `;

    container.innerHTML = heroHTML + filterHTML;

    const grid = document.createElement('div');
    grid.className = "p-4 grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in";
    
    const filteredProducts = activeCategory === "tümü" ? products : products.filter(p => p.category === activeCategory);

    filteredProducts.forEach(product => {
        grid.innerHTML += `
            <div class="bg-card-blue rounded-3xl p-3 shadow-sm relative flex flex-col border border-blue-100">
                <div onclick="showPage('detail', ${product.id})" class="bg-white rounded-2xl aspect-square flex items-center justify-center p-4 mb-3 cursor-pointer">
                    <img src="${product.image}" class="max-w-full max-h-full object-contain">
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
            </div>
        `;
    });
    container.appendChild(grid);
}

function setCategory(cat) {
    activeCategory = cat;
    renderPage('home', null, false);
}

// --- 5. ÜRÜN DETAY (Yorumlar Eklendi) ---
function renderDetail(id) {
    const product = products.find(p => p.id === id);
    const container = document.getElementById('product-container');
    
    container.innerHTML = `
        <div class="bg-white min-h-screen animate-fade-in pb-20">
            <div class="p-4 flex items-center border-b sticky top-0 bg-white z-10">
                <button onclick="showPage('home')" class="text-accent-navy font-bold"> ← Geri </button>
                <span class="mx-auto font-bold">Ürün Bilgi Sayfası</span>
            </div>
            <div class="p-6 max-w-2xl mx-auto">
                <div class="bg-slate-50 rounded-3xl p-8 flex justify-center">
                    <img src="${product.image}" class="max-h-60 object-contain">
                </div>
                <div class="mt-6">
                    <h2 class="text-2xl font-black text-slate-800">${product.name}</h2>
                    <div class="flex items-center text-sm text-yellow-500 mt-2">
                        ★ ${product.rating} <span class="text-slate-400 ml-2">(${product.reviewCount} Değerlendirme)</span>
                    </div>
                    <p class="text-accent-navy font-black text-3xl mt-4">${product.price.toLocaleString('tr-TR')} ₺</p>
                    <p class="text-slate-500 mt-6 text-sm leading-relaxed border-t pt-4">${product.description}</p>
                    
                    <div class="mt-10 border-t pt-6">
                        <h4 class="font-bold text-slate-800 mb-4">Ürün Yorumları</h4>
                        ${product.dummyReviews.map(rev => `
                            <div class="mb-4 bg-slate-50 p-4 rounded-2xl">
                                <div class="flex text-yellow-500 text-[10px] mb-1">★★★★★</div>
                                <p class="text-xs text-slate-600 italic">"${rev}"</p>
                            </div>
                        `).join('')}
                    </div>

                    <button onclick="addToCart(${product.id})" class="w-full bg-accent-navy text-white py-4 rounded-2xl font-bold mt-6 shadow-xl active:scale-95 transition-all">
                        SEPETE EKLE
                    </button>
                </div>
            </div>
        </div>
    `;
}

// --- 6. SEPET (Kargo Ücreti ve Detay Geçişi) ---
function renderCart() {
    const container = document.getElementById('product-container');
    container.className = "p-4 animate-fade-in max-w-2xl mx-auto pb-32";

    if (cart.length === 0) {
        container.innerHTML = `<div class="text-center py-20"><p class="text-slate-400 font-bold">Sepetiniz Boş</p></div>`;
        return;
    }

    const araToplam = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // KARGO MANTIĞI: 1000 TL altı 79.99 TL
    const kargoUcreti = araToplam < 1000 ? 79.99 : 0;
    const genelToplam = araToplam + kargoUcreti;

    container.innerHTML = `
        <h2 class="text-2xl font-black text-slate-800 mb-6">Sepetim</h2>
        <div class="space-y-4">
            ${cart.map((item, index) => `
                <div class="bg-white p-4 rounded-2xl flex items-center shadow-sm border border-slate-100">
                    <div onclick="showPage('detail', ${item.id})" class="w-16 h-16 flex-shrink-0 cursor-pointer">
                        <img src="${item.image}" class="w-full h-full object-contain">
                    </div>
                    <div class="ml-4 flex-grow">
                        <h4 onclick="showPage('detail', ${item.id})" class="font-bold text-slate-800 text-[11px] cursor-pointer">${item.name}</h4>
                        <p class="text-accent-navy font-bold text-sm">${item.price.toLocaleString('tr-TR')} ₺</p>
                        <div class="flex items-center mt-2 space-x-3">
                            <button onclick="changeQuantity(${index}, -1)" class="w-7 h-7 bg-slate-100 rounded-lg font-bold text-accent-navy">-</button>
                            <span class="text-sm font-bold">${item.quantity}</span>
                            <button onclick="changeQuantity(${index}, 1)" class="w-7 h-7 bg-slate-100 rounded-lg font-bold text-accent-navy">+</button>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${index})" class="text-red-400 ml-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                </div>
            `).join('')}
        </div>

        <div class="mt-8 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div class="space-y-2 mb-4 text-sm">
                <div class="flex justify-between"><span class="text-slate-400">Ara Toplam:</span> <span class="font-bold">${araToplam.toLocaleString('tr-TR')} ₺</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Kargo:</span> <span class="${kargoUcreti === 0 ? 'text-green-500' : 'text-red-400'} font-bold">${kargoUcreti === 0 ? 'Bedava' : kargoUcreti + ' ₺'}</span></div>
            </div>
            <div class="flex justify-between items-center border-t pt-4">
                <span class="font-black text-lg">Toplam:</span>
                <span class="text-2xl font-black text-accent-navy">${genelToplam.toLocaleString('tr-TR')} ₺</span>
            </div>
            <button onclick="checkout()" class="w-full bg-accent-navy text-white py-4 rounded-2xl font-bold mt-6 shadow-lg active:scale-95 transition-all">SİPARİŞİ ONAYLA</button>
        </div>
    `;
}

// DUMMY PROFİL SAYFASI
function renderProfile() {
    document.getElementById('product-container').innerHTML = `
        <div class="p-10 text-center animate-fade-in">
            <div class="w-24 h-24 bg-card-blue rounded-full mx-auto mb-6 flex items-center justify-center text-accent-navy">
                <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            </div>
            <h2 class="text-xl font-black">Muharrem Tarayan</h2>
            <p class="text-slate-400 text-sm">Üniversite Öğrencisi</p>
            <div class="mt-10 space-y-3">
                <div class="bg-white p-4 rounded-2xl text-left font-bold shadow-sm border border-slate-100 flex justify-between">Geçmiş Siparişlerim <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"></path></svg></div>
                <div class="bg-white p-4 rounded-2xl text-left font-bold shadow-sm border border-slate-100 flex justify-between">Adres Bilgilerim <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"></path></svg></div>
            </div>
        </div>
    `;
}

// --- 7. YARDIMCI FONKSİYONLAR (Dokunulmadı) ---
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    showToast(`${product.name} eklendi!`);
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

function saveCart() {
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    if(document.getElementById('cart-count-nav')) document.getElementById('cart-count-nav').innerText = count;
    if(document.getElementById('cart-count-footer')) document.getElementById('cart-count-footer').innerText = count;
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
    container.innerHTML = `<div class="flex flex-col items-center justify-center py-40 animate-pulse"><h2 class="text-xl font-bold">Sipariş Hazırlanıyor...</h2></div>`;
    setTimeout(() => {
        container.innerHTML = `<div class="text-center py-40 p-6"><h2 class="text-3xl font-black mb-4 text-green-600">Sipariş Alındı!</h2><p class="text-slate-400 mb-10 text-sm">#98231 nolu siparişiniz oluşturuldu.</p><button onclick="showPage('home')" class="bg-accent-navy text-white px-10 py-4 rounded-2xl font-bold">Anasayfaya Dön</button></div>`;
        cart = [];
        saveCart();
    }, 2000);
}

renderPage('home');