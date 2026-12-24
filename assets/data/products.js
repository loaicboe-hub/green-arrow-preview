/* ==========================================================================
   GREEN ARROW — SITE DATA
   --------------------------------------------------------------------------
   Edit this file to fill the site. Every field is bilingual ({ ar, en }).
   Leave a field empty ('') and the layout omits it instead of printing a
   placeholder. Products without an `image` fall back to the designed panel
   (brand chevron on the sector gradient).
   ========================================================================== */

window.GA_SITE_DATA = {
  /* Direct contact details used by the contact-form fallback. */
  contact: {
    email: 'info@greenarrow-co.com', // from the project's MySQL seed data
    whatsapp: '' // international format without "+", e.g. "2499xxxxxxxx"
  },

  /* Management team. Empty = the section is not rendered at all. */
  management: [
    // {
    //   photo: 'assets/images/team/name.jpg',
    //   role: { ar: 'رئيس مجلس الإدارة', en: 'Chairman of the Board' },
    //   name: { ar: '', en: '' },
    //   bio: { ar: '', en: '' }
    // }
  ],

  /* Products. Only values already stated by the client are filled in;
     season stays empty until the client supplies it. */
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
      season: { ar: '', en: '' },
      image: 'assets/images/agriculture.jpg'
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
      season: { ar: '', en: '' },
      image: 'assets/images/meat-export.jpg'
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
      season: { ar: '', en: '' },
      image: 'assets/images/cotton-export.jpg'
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
      season: { ar: '', en: '' },
      image: 'assets/images/solar-desalination.jpg'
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
      season: { ar: '', en: '' },
      image: 'assets/images/frozen-produce.jpg'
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
      season: { ar: '', en: '' },
      image: 'assets/images/poultry-feed.jpg'
    }
  ]
};
