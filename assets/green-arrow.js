(function () {
  /* v2 key: the old key was written on every load, so its value cannot tell an
     explicit Arabic choice apart from the old Arabic default. */
  const LANG_KEY = 'ga_lang_v2';
  const DATA = window.GA_SITE_DATA || {};
  let PRODUCTS = Array.isArray(DATA.products) ? DATA.products : [];
  const MANAGEMENT = Array.isArray(DATA.management) ? DATA.management : [];
  const CONTACT = DATA.contact || {};

  /* Products endpoint. Relative to public/index.html, so it resolves to
     /api/products.php in the documented layout. On the static preview the
     request 404s and the bundled products.js stays in use. */
  const PRODUCTS_ENDPOINT = '../api/products.php';

  const CHEVRON_SVG =
    '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">' +
    '<path d="M6 6L20 24L6 42H15L29 24L15 6H6Z" fill="currentColor" opacity="0.55"/>' +
    '<path d="M18 6L34 24L18 42H28L44 24L28 6H18Z" fill="currentColor"/>' +
    '</svg>';

  let activeActivity = '';
  let lastProductTrigger = null;

  /* English is the default for a first visit. Only an explicit choice of
     Arabic is remembered and restored. */
  function getStoredLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    return saved === 'ar' ? 'ar' : 'en';
  }

  function isArabic() {
    return document.documentElement.lang !== 'en';
  }

  /* {ar, en} value for the active language, falling back to the other one. */
  function pick(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    const primary = isArabic() ? value.ar : value.en;
    const secondary = isArabic() ? value.en : value.ar;
    return (primary || secondary || '').trim();
  }

  function t(ar, en) {
    return isArabic() ? ar : en;
  }

  function applyLanguage(lang) {
    const ar = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    localStorage.setItem(LANG_KEY, lang);

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = ar ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });

    document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', ar ? el.getAttribute('data-ar-placeholder') : el.getAttribute('data-en-placeholder'));
    });

    document.querySelectorAll('[data-ar-alt][data-en-alt]').forEach((el) => {
      el.setAttribute('alt', ar ? el.getAttribute('data-ar-alt') : el.getAttribute('data-en-alt'));
    });

    document.querySelectorAll('[data-ar-aria][data-en-aria]').forEach((el) => {
      el.setAttribute('aria-label', ar ? el.getAttribute('data-ar-aria') : el.getAttribute('data-en-aria'));
    });

    const root = document.documentElement;
    const title = ar ? root.getAttribute('data-ar-title') : root.getAttribute('data-en-title');
    if (title) document.title = title;
    const desc = ar ? root.getAttribute('data-ar-desc') : root.getAttribute('data-en-desc');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (desc && metaDesc) metaDesc.setAttribute('content', desc);

    const langBtn = document.getElementById('ga-lang-toggle');
    if (langBtn) {
      langBtn.textContent = ar ? 'EN' : 'العربية';
      langBtn.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل إلى العربية');
    }

    closeProduct();
    renderProducts();
    renderManagement();
    renderContactFallbackButtons();
  }

  /* ---------------------------------------------------------------- products */

  function normalizeProduct(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const name = raw.name || { ar: raw.name_ar || '', en: raw.name_en || '' };
    if (!pick(name)) return null;
    return {
      slug: raw.slug || '',
      activitySlug: raw.activitySlug || raw.activity_slug || raw.slug || '',
      activity: raw.activity || { ar: raw.activity_ar || '', en: raw.activity_en || '' },
      name: name,
      desc: raw.desc || { ar: raw.desc_ar || '', en: raw.desc_en || '' },
      details: raw.details || { ar: raw.details_ar || '', en: raw.details_en || '' },
      season: raw.season || { ar: raw.season_ar || '', en: raw.season_en || '' },
      image: raw.image || raw.image_url || ''
    };
  }

  function setProducts(list) {
    const clean = (Array.isArray(list) ? list : []).map(normalizeProduct).filter(Boolean);
    if (clean.length) PRODUCTS = clean;
  }

  /* The bundled data renders first so the page is never empty. If the PHP
     API answers with products, they replace it. */
  function loadProducts() {
    if (!window.fetch) return;
    fetch(PRODUCTS_ENDPOINT, { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || data.ok !== true || !Array.isArray(data.products) || !data.products.length) return;
        setProducts(data.products);
        renderProducts();
      })
      .catch(() => {});
  }

  function renderProductFilters() {
    const box = document.getElementById('ga-product-filters');
    if (!box) return;
    box.innerHTML = '';

    const activities = [];
    PRODUCTS.forEach((p) => {
      const slug = p.activitySlug || p.slug;
      if (!slug || activities.some((a) => a.slug === slug)) return;
      activities.push({ slug: slug, label: pick(p.activity) });
    });

    if (!activities.length) return;

    const addChip = (label, value) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ga-filter-btn' + (activeActivity === value ? ' is-active' : '');
      btn.setAttribute('aria-pressed', activeActivity === value ? 'true' : 'false');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        activeActivity = value;
        renderProducts();
      });
      box.appendChild(btn);
    };

    addChip(t('الكل', 'All'), '');
    activities.forEach((a) => addChip(a.label || a.slug, a.slug));
  }

  function productCard(product) {
    const card = document.createElement('article');
    card.className = 'ga-product-card';

    const visual = document.createElement('div');
    visual.className = 'ga-product-visual';

    const fallback = document.createElement('span');
    fallback.className = 'ga-product-fallback';
    fallback.setAttribute('aria-hidden', 'true');
    fallback.innerHTML = CHEVRON_SVG;
    visual.appendChild(fallback);

    const image = product.image;
    if (image) {
      const img = document.createElement('img');
      img.src = image;
      img.loading = 'lazy';
      img.alt = pick(product.imageAlt) || pick(product.name);
      img.addEventListener('error', () => img.classList.add('is-missing'));
      visual.appendChild(img);
    }

    const activityLabel = pick(product.activity);
    if (activityLabel) {
      const badge = document.createElement('span');
      badge.className = 'ga-product-badge';
      badge.textContent = activityLabel;
      visual.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'ga-product-body';

    const name = document.createElement('h3');
    name.className = 'ga-product-name';
    name.textContent = pick(product.name);
    body.appendChild(name);

    const desc = pick(product.desc);
    if (desc) {
      const p = document.createElement('p');
      p.className = 'ga-product-desc';
      p.textContent = desc;
      body.appendChild(p);
    }

    const season = pick(product.season);
    if (season) {
      const chip = document.createElement('span');
      chip.className = 'ga-product-season';
      chip.textContent = t('الموسم: ', 'Season: ') + season;
      body.appendChild(chip);
    }

    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'ga-product-more';
    more.textContent = t('التفاصيل', 'View details');
    more.setAttribute('aria-haspopup', 'dialog');
    more.addEventListener('click', () => openProduct(product, more));
    body.appendChild(more);

    visual.setAttribute('data-open', '');
    visual.addEventListener('click', () => openProduct(product, more));

    card.appendChild(visual);
    card.appendChild(body);
    return card;
  }

  function renderProducts() {
    const grid = document.getElementById('ga-products-grid');
    if (!grid) return;
    renderProductFilters();

    const list = activeActivity
      ? PRODUCTS.filter((p) => (p.activitySlug || p.slug) === activeActivity)
      : PRODUCTS;

    grid.innerHTML = '';
    const empty = document.getElementById('ga-products-empty');
    if (!list.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    list.forEach((p) => grid.appendChild(productCard(p)));
  }

  /* ------------------------------------------------------------ product dialog */

  let currentProduct = null;

  function openProduct(product, trigger) {
    const modal = document.getElementById('ga-product-modal');
    if (!modal) return;
    currentProduct = product;
    lastProductTrigger = trigger || null;

    const activity = document.getElementById('ga-modal-activity');
    const title = document.getElementById('ga-modal-title');
    const desc = document.getElementById('ga-modal-desc');
    const season = document.getElementById('ga-modal-season');

    if (activity) activity.textContent = pick(product.activity);
    if (title) title.textContent = pick(product.name);
    if (desc) desc.textContent = pick(product.details) || pick(product.desc);
    if (season) {
      const seasonText = pick(product.season);
      season.hidden = !seasonText;
      season.textContent = seasonText ? t('الموسم: ', 'Season: ') + seasonText : '';
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.ga-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProduct() {
    const modal = document.getElementById('ga-product-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    currentProduct = null;
    if (lastProductTrigger && typeof lastProductTrigger.focus === 'function') lastProductTrigger.focus();
    lastProductTrigger = null;
  }

  function requestQuote() {
    const product = currentProduct;
    closeProduct();
    const form = document.getElementById('ga-contact-form');
    if (!form || !product) return;

    const name = pick(product.name);
    const subject = form.querySelector('#subject');
    const message = form.querySelector('#message');
    const activity = form.querySelector('#activity_slug');

    if (activity && product.activitySlug) {
      const match = [...activity.options].some((o) => o.value === product.activitySlug);
      if (match) activity.value = product.activitySlug;
    }
    if (subject) subject.value = t('طلب عرض سعر: ', 'Quote request: ') + name;
    if (message) message.value = t('أرغب في الحصول على عرض سعر لـ ', 'I would like a quote for ') + name + '.';

    const contact = document.getElementById('contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (subject) subject.focus({ preventScroll: true });
  }

  function initProductModal() {
    const modal = document.getElementById('ga-product-modal');
    if (!modal) return;
    modal.querySelectorAll('[data-ga-close]').forEach((el) => {
      el.addEventListener('click', closeProduct);
    });
    const quote = document.getElementById('ga-modal-quote');
    if (quote) quote.addEventListener('click', requestQuote);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProduct();
    });
  }

  /* -------------------------------------------------------------- management */

  function renderManagement() {
    const section = document.getElementById('management');
    const grid = document.getElementById('ga-management-grid');
    const navLink = document.querySelector('#ga-nav a[href="#management"]');
    if (!section || !grid) return;

    grid.innerHTML = '';
    if (!MANAGEMENT.length) {
      section.hidden = true;
      if (navLink) navLink.hidden = true;
      return;
    }

    section.hidden = false;
    if (navLink) navLink.hidden = false;

    MANAGEMENT.forEach((member, index) => {
      const card = document.createElement('article');
      card.className = 'ga-leader-card';

      const photo = document.createElement('div');
      photo.className = 'ga-leader-photo';
      if (member.photo) {
        const img = document.createElement('img');
        img.src = member.photo;
        img.alt = pick(member.name);
        img.loading = 'lazy';
        photo.appendChild(img);
      } else {
        const initials = document.createElement('span');
        initials.className = 'ga-leader-initials';
        initials.setAttribute('aria-hidden', 'true');
        initials.textContent = String(index + 1).padStart(2, '0');
        photo.appendChild(initials);
      }

      const body = document.createElement('div');
      body.className = 'ga-leader-body';

      const role = pick(member.role);
      if (role) {
        const roleEl = document.createElement('div');
        roleEl.className = 'ga-leader-role';
        roleEl.textContent = role;
        body.appendChild(roleEl);
      }

      const name = document.createElement('h3');
      name.className = 'ga-leader-name';
      name.textContent = pick(member.name);
      body.appendChild(name);

      const bio = pick(member.bio);
      if (bio) {
        const p = document.createElement('p');
        p.className = 'ga-leader-bio';
        p.textContent = bio;
        body.appendChild(p);
      }

      card.appendChild(photo);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------ contact form */

  function contactLinks() {
    const links = [];
    if (CONTACT.whatsapp) {
      const digits = String(CONTACT.whatsapp).replace(/[^\d]/g, '');
      if (digits) {
        links.push({
          href: 'https://wa.me/' + digits,
          label: t('تواصل عبر واتساب', 'Message us on WhatsApp'),
          kind: 'whatsapp'
        });
      }
    }
    if (CONTACT.email) {
      links.push({
        href: 'mailto:' + CONTACT.email,
        label: CONTACT.email,
        kind: 'email'
      });
    }
    return links;
  }

  function renderContactFallbackButtons() {
    const box = document.getElementById('ga-form-fallback-actions');
    if (!box) return;
    box.innerHTML = '';
    contactLinks().forEach((link) => {
      const a = document.createElement('a');
      a.className = 'ga-fallback-btn ga-fallback-btn--' + link.kind;
      a.href = link.href;
      a.textContent = link.label;
      if (link.kind === 'whatsapp') {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      box.appendChild(a);
    });
  }

  function showContactFallback() {
    const fallback = document.getElementById('ga-form-fallback');
    if (!fallback) return;
    renderContactFallbackButtons();
    fallback.hidden = false;
  }

  function hideContactFallback() {
    const fallback = document.getElementById('ga-form-fallback');
    if (fallback) fallback.hidden = true;
  }

  function initContactForm() {
    const form = document.getElementById('ga-contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('ga-form-status');
      const btn = form.querySelector('button[type="submit"]');
      if (status) {
        status.className = '';
        status.textContent = '';
      }
      hideContactFallback();
      if (btn) btn.disabled = true;

      const payload = {
        full_name: form.full_name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        branch_code: form.branch_code.value,
        activity_slug: form.activity_slug.value,
        subject: form.subject.value.trim(),
        message: form.message.value.trim(),
        website_url: form.website_url ? form.website_url.value.trim() : '',
        lang: document.documentElement.lang
      };

      try {
        const res = await fetch('../api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        let data = null;
        try {
          data = await res.json();
        } catch (parseError) {
          data = null;
        }

        if (res.ok && data && data.ok) {
          if (status) {
            status.className = 'ga-alert ga-alert-success';
            status.textContent = t(
              'تم استلام رسالتك بنجاح. سيتواصل معك فريقنا قريباً.',
              'Your message has been received. Our team will contact you shortly.'
            );
          }
          form.reset();
          return;
        }

        if (status) {
          status.className = 'ga-alert ga-alert-error';
          status.textContent = t(
            'تعذّر إرسال الرسالة الآن. يمكنك التواصل معنا مباشرة من الخيارات أدناه.',
            'The message could not be sent right now. You can reach us directly using the options below.'
          );
        }
        showContactFallback();
      } catch (err) {
        if (status) {
          status.className = 'ga-alert ga-alert-error';
          status.textContent = t(
            'تعذّر الوصول إلى نظام استلام الرسائل حالياً. يمكنك التواصل معنا مباشرة من الخيارات أدناه.',
            'The message service is not reachable right now. You can reach us directly using the options below.'
          );
        }
        showContactFallback();
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  /* -------------------------------------------------------------- navigation */

  function initMenu() {
    const menuBtn = document.getElementById('ga-menu-toggle');
    const nav = document.getElementById('ga-nav');
    if (!menuBtn || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    menuBtn.addEventListener('click', () => {
      setOpen(!nav.classList.contains('is-open'));
    });

    /* A tapped link scrolls the page, so the panel has to close with it. */
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(getStoredLang());
    loadProducts();

    const langBtn = document.getElementById('ga-lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const next = document.documentElement.lang === 'ar' ? 'en' : 'ar';
        applyLanguage(next);
      });
    }

    initMenu();
    initProductModal();
    initContactForm();
  });
})();
