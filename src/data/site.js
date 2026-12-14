// All editable content lives here.
// Everything marked PLACEHOLDER is sample copy — replace it with your real
// business details and prices before going live.

export const site = {
  name: 'BARBER',

  // PLACEHOLDER — your WhatsApp number, digits only, country code first.
  whatsappNumber: '00000000000',
  whatsappMessage: 'سلام! می‌خواهم یک نوبت رزرو کنم.',

  contact: {
    // PLACEHOLDER — your shop address.
    address: 'خیابان نمونه، پلاک ۱۲، شهر شما',
    // PLACEHOLDER — your phone number.
    phone: '+00 000 000 000',
    phoneHref: 'tel:+00000000000',
    // PLACEHOLDER — your Instagram profile.
    instagram: '@yourbarbershop',
    instagramUrl: 'https://www.instagram.com/',
    // PLACEHOLDER — your opening hours.
    hours: [
      { days: 'شنبه تا چهارشنبه', time: '۹:۰۰ تا ۲۰:۰۰' },
      { days: 'پنجشنبه', time: '۹:۰۰ تا ۱۸:۰۰' },
      { days: 'جمعه', time: 'تعطیل' },
    ],
  },

  features: [
    {
      title: 'تجربه',
      text: 'سال‌ها تجربه، تکنیک‌های حرفه‌ای و توجه به تمام جزئیات.',
    },
    {
      title: 'صمیمیت',
      text: 'فضایی گرم و صمیمی که هر مشتری در آن احساس راحتی و ارزشمندی کند.',
    },
    {
      title: 'تناسب',
      text: 'استایل‌های مدرن، آرایشگری کلاسیک و ظاهری که با شخصیت شما هماهنگ است.',
    },
  ],

  gallery: [
    { src: '/images/gallery-1.jpg', alt: 'آرایشگر در حال کوتاه کردن موی مشتری از پشت سر' },
    { src: '/images/gallery-2.jpg', alt: 'فضای داخلی آرایشگاه با آرایشگران در حال کار' },
    { src: '/images/gallery-3.jpg', alt: 'نمای نزدیک از فرم‌دهی ریش توسط آرایشگر' },
    { src: '/images/gallery-4.jpg', alt: 'آرایشگر در حال استفاده از ماشین برای فید مدرن' },
  ],

  // PLACEHOLDER prices — replace with your own.
  services: [
    {
      name: 'کوتاهی کلاسیک',
      description: 'برش با قیچی، شست‌وشو و فینیش، متناسب با فرم سر و نوع موی شما.',
      price: '€25',
    },
    {
      name: 'فید پوستی',
      description: 'فید تدریجی و تمیز با فینیش کامل تا سطح پوست.',
      price: '€28',
    },
    {
      name: 'اصلاح ریش',
      description: 'فرم‌دهی و خط‌اندازی ریش و اتمام کار با حوله گرم.',
      price: '€18',
    },
    {
      name: 'کوتاهی مو و ریش',
      description: 'سرویس کامل؛ کوتاهی مو و اصلاح ریش در یک نوبت.',
      price: '€38',
    },
    {
      name: 'استایل مو',
      description: 'شست‌وشو، براشینگ و استایل برای ظاهری مرتب و ماندگار.',
      price: '€15',
    },
    {
      name: 'کوتاهی کودکان',
      description: 'برشی صبورانه و دقیق برای کوچک‌ترین مشتری‌های ما.',
      price: '€16',
    },
  ],
};

export const navLinks = [
  { id: 'home', label: 'خانه' },
  { id: 'services', label: 'خدمات' },
  { id: 'about', label: 'درباره ما' },
  { id: 'contact', label: 'تماس با ما' },
];

export const bookingLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage
)}`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.contact.address
)}`;
