/* ==========================================================================
   GREEN ARROW — SITE DATA (bundled fallback)
   --------------------------------------------------------------------------
   Edit this file to fill the static site. Every text field is bilingual
   ({ ar, en }). Leave a field empty ('') and the layout omits it instead of
   printing a placeholder.

   When the site is deployed on PHP/MySQL, the products come from the API
   (api/products.php) and this file is only the offline fallback, so the
   static preview keeps working. The admin panel edits the database, not
   this file.

   TODO(client) — needed before launch:
     * contact.email: the current address is a placeholder on a domain that
       is not registered. Replace with the client's real inbox.
     * contact.whatsapp: empty, so the WhatsApp button never renders. Add the
       number in international format without "+", e.g. "2499xxxxxxxx".
     * management: empty, so the leadership section and its nav link stay
       hidden until the client sends names, job titles and photos.
     * product season: every season is empty, so no season chip renders.
     * product photos: the six product cards use their own licensed photos
       (public/assets/images/products/), separate from the activity photos.
       Replace them with real packshots when the client supplies them.
   ========================================================================== */

window.GA_SITE_DATA = {
  /* Direct contact details used by the contact-form fallback. */
  contact: {
    email: 'info@greenarrow-co.com', // TODO(client): placeholder domain, not registered
    whatsapp: '' // TODO(client): international format without "+", e.g. "2499xxxxxxxx"
  },

  /* Management team. Empty = the section is not rendered at all. */
  management: [
    // TODO(client): one entry per board member, e.g.
    // {
    //   photo: 'assets/images/team/name.jpg',
    //   role: { ar: 'رئيس مجلس الإدارة', en: 'Chairman of the Board' },
    //   name: { ar: '', en: '' },
    //   bio: { ar: '', en: '' }
    // }
  ],

  /* Products. Only values already stated by the client are filled in;
     season stays empty until the client supplies it. Products carry no
     photo of their own, so no photograph is repeated between the activity
     cards and the product cards. */
  products: [
    {
      slug: 'potatoes',
      activitySlug: 'agriculture',
      activity: { ar: 'الزراعة', en: 'Agriculture' },
      name: { ar: 'بطاطس', en: 'Potatoes' },
      desc: {
        ar: 'إنتاج وتوريد البطاطس من المشاريع الزراعية للشركة.',
        en: 'Potatoes produced and supplied from the company agricultural operations.'
      },
      details: {
        ar: 'تُورَّد البطاطس من مشاريع الشركة الزراعية بحسب موسم الحصاد وطلب السوق. تواصل معنا للمواعيد والكميات المطلوبة.',
        en: 'Supplied from the company agricultural projects according to harvest season and market demand. Contact us for availability and volumes.'
      },
      season: { ar: '', en: '' },
      image: 'assets/images/products/potatoes.jpg',
      imageAlt: {
        ar: 'بطاطس طازجة محصودة مكوّمة معاً',
        en: 'Freshly harvested potatoes piled together'
      }
    },
    {
      slug: 'frozen-beef-cuts',
      activitySlug: 'meat-export',
      activity: { ar: 'تصدير اللحوم', en: 'Meat Export' },
      name: { ar: 'لحوم مقطعة مجمدة', en: 'Frozen Cut Meat' },
      desc: {
        ar: 'لحوم مقطعة مجمدة وفق معايير الجودة والسلامة الغذائية.',
        en: 'Frozen cut meat handled to strict quality and food-safety standards.'
      },
      details: {
        ar: 'لحوم مقطعة مجمدة تُجهَّز وفق معايير الجودة والسلامة الغذائية، مع سلسلة تبريد متكاملة حتى الشحن.',
        en: 'Frozen cut meat prepared to food-safety standards, kept on a full cold chain through to shipment.'
      },
      season: { ar: '', en: '' },
      image: 'assets/images/products/frozen-cut-meat.jpg',
      imageAlt: {
        ar: 'شرائح لحم بقري مقطعة موضوعة على الثلج',
        en: 'Sliced beef laid on crushed ice'
      }
    },
    {
      slug: 'sudanese-cotton',
      activitySlug: 'cotton-export',
      activity: { ar: 'تصدير الأقطان', en: 'Cotton Export' },
      name: { ar: 'قطن سوداني', en: 'Sudanese Cotton' },
      desc: {
        ar: 'أقطان للتصدير إلى أسواق المنسوجات العالمية.',
        en: 'Cotton for export to global textile markets.'
      },
      details: {
        ar: 'قطن سوداني يُورَّد لأسواق المنسوجات العالمية. تواصل معنا لتفاصيل الفرز والتغليف والكميات.',
        en: 'Sudanese cotton supplied to global textile markets. Contact us for grading, packaging and volume details.'
      },
      season: { ar: '', en: '' },
      image: 'assets/images/products/sudanese-cotton.jpg'
    },
    {
      slug: 'solar-desalination-units',
      activitySlug: 'solar-desalination',
      activity: { ar: 'محطات تحلية المياه', en: 'Solar Desalination' },
      name: { ar: 'محطات تحلية بالطاقة الشمسية', en: 'Solar-Powered Desalination Plants' },
      desc: {
        ar: 'محطات تحلية مياه تعمل بالطاقة الشمسية للمشاريع والمجتمعات.',
        en: 'Solar-powered desalination plants for projects and communities.'
      },
      details: {
        ar: 'محطات تحلية تعمل بالطاقة الشمسية للمشاريع والمجتمعات، وتُحدَّد سعتها حسب الموقع والاحتياج.',
        en: 'Solar-powered desalination plants for projects and communities; capacity is set per site and demand.'
      },
      season: { ar: '', en: '' },
      image: 'assets/images/products/solar-desalination.jpg'
    },
    {
      slug: 'frozen-fruits-vegetables',
      activitySlug: 'frozen-produce',
      activity: { ar: 'المجمدات', en: 'Frozen Produce' },
      name: { ar: 'فواكه وخضروات مجمدة', en: 'Frozen Fruit & Vegetables' },
      desc: {
        ar: 'مانجا، فراولة، قرنبيط، بروكلي، بازلاء.',
        en: 'Mango, strawberry, cauliflower, broccoli, and green peas.'
      },
      details: {
        ar: 'مانجا وفراولة وقرنبيط وبروكلي وبازلاء مجمدة. تواصل معنا للعبوات والكميات.',
        en: 'Frozen mango, strawberry, cauliflower, broccoli and green peas. Contact us for pack sizes and volumes.'
      },
      season: { ar: '', en: '' },
      image: 'assets/images/products/frozen-fruit-vegetables.jpg'
    },
    {
      slug: 'poultry-feed',
      activitySlug: 'poultry-feed',
      activity: { ar: 'أعلاف الدواجن', en: 'Poultry Feed' },
      name: { ar: 'أعلاف دواجن', en: 'Poultry Feed' },
      desc: {
        ar: 'تركيبات أعلاف متوازنة لدعم قطاع الثروة الداجنة.',
        en: 'Balanced feed formulations supporting the poultry sector.'
      },
      details: {
        ar: 'تركيبات أعلاف دواجن متوازنة للمزارع التجارية. تواصل معنا للمواصفات والكميات.',
        en: 'Balanced poultry feed formulations for commercial farms. Contact us for specifications and volumes.'
      },
      season: { ar: '', en: '' },
      image: 'assets/images/products/poultry-feed.jpg'
    }
  ]
};
