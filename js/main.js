const I18N = {
  en: {
    "nav.home": "Home", "nav.shop": "Shop", "nav.order": "Order", "nav.contact": "Contact",
    "hero.title": "Fishing kit for everyone", "hero.text": "We supply fishing kit and accessories for the whole local community. We specialise in working with people with learning disabilities and mental health needs.", "hero.cta": "Shop starter kits",
    "feat.free": "Free local delivery", "feat.free.d": "Free delivery within a 2 mile radius.",
    "feat.collect": "Click & Collect", "feat.collect.d": "Order online and collect from our unit.",
    "feat.support": "Here to help", "feat.support.d": "Always available for support — just give us a call.",
    "feat.starter": "Low-cost starter kits", "feat.starter.d": "Everything you need to start fishing, at a low cost.",
    "shop.title": "Our products", "shop.text": "Five hand-picked items. More coming soon.",
    "home.featured": "Starter kits", "btn.viewAll": "View all products", "btn.add": "Add to basket", "btn.added": "Added ✓",
    "basket": "Basket", "product.usage": "What it's for", "product.benefits": "Why you'll like it",
    "footer.text": "Funky Fish — Fishing kit for our local community.",
    "order.title": "Complete your order", "form.details": "Your Details", "form.name": "Full Name", "form.phone": "Phone Number",
    "form.delivery": "Delivery Method", "form.collect": "Click & Collect (From our unit)", "form.deliver": "Local Delivery (Free within 2 miles)",
    "form.address": "Delivery Address (if applicable)", "form.payment": "Payment Method", "form.cash": "Cash on Delivery/Collect",
    "form.bank": "Bank Transfer", "form.card": "Card (Demo)", "form.submit": "Place Order",
    "basket.summary": "Order Summary", "basket.total": "Total:", "basket.empty": "Your basket is empty.",
    "contact.title": "We're here to help", "contact.subtitle": "Always available for support. Just give us a call or drop by.",
    "contact.address": "📍 Our Address", "contact.phone": "📞 Phone", "contact.hours": "Mon - Fri: 9am - 5pm",
    "contact.bankTitle": "🏦 Bank Details", "contact.bankName": "Name:", "contact.bankSort": "Sort Code:", "contact.bankAcc": "Account:"
  },
  ar: {
    "nav.home": "الرئيسية", "nav.shop": "المنتجات", "nav.order": "اطلب", "nav.contact": "تواصل",
    "hero.title": "أدوات صيد للجميع", "hero.text": "بنوفر أدوات ومستلزمات صيد لكل المجتمع المحلي. متخصصين في التعامل مع أصحاب صعوبات التعلم والاحتياجات النفسية.", "hero.cta": "تسوق باقات البداية",
    "feat.free": "توصيل محلي مجاني", "feat.free.d": "توصيل مجاني في نطاق 2 ميل.",
    "feat.collect": "اطلب واستلم", "feat.collect.d": "اطلب أونلاين واستلم من مكاننا.",
    "feat.support": "إحنا هنا للمساعدة", "feat.support.d": "دائمًا متاحين للدعم — كلمنا في أي وقت.",
    "feat.starter": "باقات بداية منخفضة التكلفة", "feat.starter.d": "كل اللي تحتاجه لتبدأ الصيد بتكلفة بسيطة.",
    "shop.title": "منتجاتنا", "shop.text": "خمس منتجات مختارة. والمزيد قريبًا.",
    "home.featured": "باقات البداية", "btn.viewAll": "شوف كل المنتجات", "btn.add": "أضف للسلة", "btn.added": "تمت الإضافة ✓",
    "basket": "السلة", "product.usage": "الاستخدام", "product.benefits": "المميزات",
    "footer.text": "فانكي فيش — أدوات صيد لمجتمعنا المحلي.",
    "order.title": "أكمل طلبك", "form.details": "بياناتك", "form.name": "الاسم بالكامل", "form.phone": "رقم التليفون",
    "form.delivery": "طريقة التوصيل", "form.collect": "استلام من المكان (Click & Collect)", "form.deliver": "توصيل محلي (مجاني في نطاق 2 ميل)",
    "form.address": "عنوان التوصيل (لو هتوصله)", "form.payment": "طريقة الدفع", "form.cash": "كاش عند الاستلام",
    "form.bank": "تحويل بنكي", "form.card": "فيزا (ديمو)", "form.submit": "تأكيد الطلب",
    "basket.summary": "ملخص الطلب", "basket.total": "الإجمالي:", "basket.empty": "سلتك فاضية.",
    "contact.title": "إحنا هنا للمساعدة", "contact.subtitle": "دائمًا متاحين للدعم. كلمنا أو تعال لزيارتنا.",
    "contact.address": "📍 عنواننا", "contact.phone": "📞 التليفون", "contact.hours": "الاثنين - الجمعة: 9ص - 5م",
    "contact.bankTitle": "🏦 بيانات البنك", "contact.bankName": "الاسم:", "contact.bankSort": "Sort Code:", "contact.bankAcc": "رقم الحساب:"
  }
};

let currentLang = localStorage.getItem("lang") || "en";
function t(key) { return I18N[currentLang][key] || key; }

function getBasket() { return JSON.parse(localStorage.getItem("basket") || "{}"); }
function saveBasket(b) { localStorage.setItem("basket", JSON.stringify(b)); }
function addToBasket(id, btnEl) {
  const b = getBasket();
  b[id] = (b[id] || 0) + 1;
  saveBasket(b);
  updateBasketCount();
  if (btnEl) {
    const old = btnEl.textContent;
    btnEl.textContent = t("btn.added");
    btnEl.disabled = true;
    setTimeout(() => { btnEl.textContent = old; btnEl.disabled = false; }, 1200);
  }
}
function updateBasketCount() {
  const count = Object.values(getBasket()).reduce((a, c) => a + c, 0);
  document.querySelectorAll("[data-basket-count]").forEach(el => el.textContent = count);
}

function productCard(p) {
  const data = p[currentLang];
  const imagesHtml = p.images.map((img, i) => 
    `<img src="${img}" alt="${data.name} - ${i+1}" class="slider-img" loading="lazy">`
  ).join("");

  return `
    <article class="card">
      <div class="slider-wrapper">
        <div class="image-slider">
          ${imagesHtml}
        </div>
        <div class="slider-hint">← Swipe / اسحب →</div>
      </div>
      <div class="card-body">
        <h3>${data.name}</h3>
        <p class="card-short">${data.short}</p>
        <p class="price">£${p.price.toFixed(2)}</p>
        <button class="btn btn-primary" onclick="addToBasket(${p.id}, this)">${t("btn.add")}</button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const featured = document.getElementById("featuredGrid");
  if (featured) featured.innerHTML = PRODUCTS.slice(0, 2).map(productCard).join("");

  const grid = document.getElementById("productGrid");
  if (grid) {
    grid.innerHTML = PRODUCTS.map(p => {
      const d = p[currentLang];
      const imagesHtml = p.images.map((img, i) => 
        `<img src="${img}" alt="${d.name} - ${i+1}" class="slider-img" loading="lazy">`
      ).join("");

      return `
        <article class="card">
          <div class="slider-wrapper">
            <div class="image-slider">
              ${imagesHtml}
            </div>
            <div class="slider-hint">← Swipe / اسحب →</div>
          </div>
          <div class="card-body">
            <h3>${d.name}</h3>
            <p class="card-short">${d.short}</p>
            <details class="details">
              <summary>${t("product.usage")} & ${t("product.benefits")}</summary>
              <p><strong>${t("product.usage")}:</strong> ${d.usage}</p>
              <p><strong>${t("product.benefits")}:</strong> ${d.benefits}</p>
            </details>
            <p class="price">£${p.price.toFixed(2)}</p>
            <button class="btn btn-primary" onclick="addToBasket(${p.id}, this)">${t("btn.add")}</button>
          </div>
        </article>
      `;
    }).join("");
  }
}

function renderBasket() {
  const container = document.getElementById("basketItems");
  if (!container) return;

  const basket = getBasket();
  let html = "";
  let total = 0;

  if (Object.keys(basket).length === 0) {
    html = `<p>${t("basket.empty")}</p>`;
  } else {
    for (const [id, qty] of Object.entries(basket)) {
      const p = PRODUCTS.find(x => x.id == id);
      if (p) {
        const itemTotal = p.price * qty;
        total += itemTotal;
        html += `
          <div class="basket-item">
            <span>${p[currentLang].name} <strong>x${qty}</strong></span>
            <span>£${itemTotal.toFixed(2)}</span>
          </div>
        `;
      }
    }
  }
  container.innerHTML = html;
  document.getElementById("basketTotal").textContent = `£${total.toFixed(2)}`;
}

function handleOrderSubmit(e) {
  e.preventDefault();
  const basket = getBasket();
  if (Object.keys(basket).length === 0) {
    alert(currentLang === "ar" ? "سلتك فاضية! أضف منتجات الأول." : "Your basket is empty! Add items first.");
    return;
  }
  alert(currentLang === "ar" ? "تم استلام طلبك بنجاح! (نسخة تجريبية)" : "Order placed successfully! (Demo version)");
  localStorage.removeItem("basket");
  updateBasketCount();
  renderBasket();
  e.target.reset();
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = currentLang === "en" ? "العربية" : "English";

  renderProducts();
  renderBasket();
  updateBasketCount();
}

function toggleLanguage() {
  currentLang = currentLang === "en" ? "ar" : "en";
  localStorage.setItem("lang", currentLang);
  applyLanguage();
}

document.addEventListener("DOMContentLoaded", applyLanguage);