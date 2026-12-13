// All editable content lives here.
// Everything marked PLACEHOLDER is sample copy — replace it with your real
// business details and prices before going live.

export const site = {
  name: 'BARBER',

  // PLACEHOLDER — your WhatsApp number, digits only, country code first.
  whatsappNumber: '00000000000',
  whatsappMessage: 'Hi! I would like to book an appointment.',

  contact: {
    // PLACEHOLDER — your shop address.
    address: 'Your Street 12, 12345 Your City',
    // PLACEHOLDER — your phone number.
    phone: '+00 000 000 000',
    phoneHref: 'tel:+00000000000',
    // PLACEHOLDER — your Instagram profile.
    instagram: '@yourbarbershop',
    instagramUrl: 'https://www.instagram.com/',
    // PLACEHOLDER — your opening hours.
    hours: [
      { days: 'Monday – Friday', time: '09:00 – 20:00' },
      { days: 'Saturday', time: '09:00 – 18:00' },
      { days: 'Sunday', time: 'Closed' },
    ],
  },

  features: [
    {
      title: 'Experience',
      text: 'Years of experience, professional techniques, and attention to every detail.',
    },
    {
      title: 'Friendly',
      text: 'A welcoming atmosphere where every client feels comfortable and appreciated.',
    },
    {
      title: 'Relevance',
      text: 'Modern styles, classic barbering, and looks that suit your personality.',
    },
  ],

  gallery: [
    { src: '/images/gallery-1.jpg', alt: 'Barber cutting a client’s hair from behind' },
    { src: '/images/gallery-2.jpg', alt: 'Barber shop interior with barbers at work' },
    { src: '/images/gallery-3.jpg', alt: 'Close-up of a barber shaping a beard' },
    { src: '/images/gallery-4.jpg', alt: 'Barber using clippers for a modern fade' },
  ],

  // PLACEHOLDER prices — replace with your own.
  services: [
    {
      name: 'Classic Haircut',
      description: 'Scissor cut, wash and finish, shaped to your head and hair type.',
      price: '€25',
    },
    {
      name: 'Skin Fade',
      description: 'Sharp graduated fade with a clean, skin-level finish.',
      price: '€28',
    },
    {
      name: 'Beard Trim',
      description: 'Beard shaped, lined up and finished with a hot towel.',
      price: '€18',
    },
    {
      name: 'Haircut & Beard Combo',
      description: 'The full service — haircut and beard, done in one visit.',
      price: '€38',
    },
    {
      name: 'Hair Styling',
      description: 'Wash, blow-dry and styling for a clean look that lasts.',
      price: '€15',
    },
    {
      name: 'Kids Haircut',
      description: 'A patient, precise cut for our youngest clients.',
      price: '€16',
    },
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export const bookingLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage
)}`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.contact.address
)}`;
