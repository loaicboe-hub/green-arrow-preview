(function () {
  const LANG_KEY = 'ga_lang';

  function getStoredLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'ar';
  }

  function applyLanguage(lang) {
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    localStorage.setItem(LANG_KEY, lang);

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = isAr ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });

    document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', isAr ? el.getAttribute('data-ar-placeholder') : el.getAttribute('data-en-placeholder'));
    });

    const langBtn = document.getElementById('ga-lang-toggle');
    if (langBtn) {
      langBtn.textContent = isAr ? 'EN' : 'العربية';
      langBtn.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(getStoredLang());

    const langBtn = document.getElementById('ga-lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const next = document.documentElement.lang === 'ar' ? 'en' : 'ar';
        applyLanguage(next);
      });
    }

    const menuBtn = document.getElementById('ga-menu-toggle');
    const nav = document.getElementById('ga-nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        nav.classList.toggle('is-open');
      });
    }

    const contactForm = document.getElementById('ga-contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('ga-form-status');
        const isAr = document.documentElement.lang === 'ar';
        const btn = contactForm.querySelector('button[type="submit"]');
        btn.disabled = true;

        const payload = {
          full_name: contactForm.full_name.value.trim(),
          email: contactForm.email.value.trim(),
          phone: contactForm.phone.value.trim(),
          branch_code: contactForm.branch_code.value,
          activity_slug: contactForm.activity_slug.value,
          subject: contactForm.subject.value.trim(),
          message: contactForm.message.value.trim(),
          lang: document.documentElement.lang
        };

        try {
          const res = await fetch('../api/contact.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            status.className = 'ga-alert ga-alert-success';
            status.textContent = isAr
              ? 'تم استلام رسالتك بنجاح. سيتواصل معك فريقنا قريباً.'
              : 'Your message has been received. Our team will contact you shortly.';
            contactForm.reset();
          } else {
            throw new Error(data.error || 'Request failed');
          }
        } catch (err) {
          status.className = 'ga-alert ga-alert-error';
          status.textContent = isAr
            ? 'تعذّر إرسال الرسالة حالياً. تأكد من تشغيل خادم PHP وقاعدة البيانات MySQL على الاستضافة.'
            : 'Unable to send message right now. Please ensure PHP and MySQL are configured on your host.';
        } finally {
          btn.disabled = false;
        }
      });
    }
  });
})();
