export const THEZAR_BRAND = {
  name: 'THEZAR',
  fullName: 'THEZAR Events',
  tagline: 'Where Talent Meets Opportunity.',
  description:
    'Celebrating creativity, discovering talent and bringing communities together through meaningful experiences.',
  logo: '/logo.png',
  logoAlt: 'THEZAR Official Logo',
  techPartner: 'Powered by Kaira Technologies',
  contact: {
    phoneDisplay: '+91 99447 04699',
    phoneHref: 'tel:+919944704699',
    whatsappHref: 'https://wa.me/919944704699',
    email: 'thezarevents@gmail.com',
    emailHref: 'mailto:thezarevents@gmail.com',
    address: 'Tirunelveli 627001, Tamil Nadu',
    officeLabel: 'THEZAR Secretariat Office',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
  colors: {
    primary: '#65000B',
    secondary: '#B50918',
    accent: '#D4A33D',
    background: '#F8F5EF',
    text: '#292929',
  },
} as const;

export const CAKE_THIRUVILA_CONFIG = {
  slug: 'cake-thiruvila',
  code: 'CT',
  name: 'Cake Thiruvila',
  tamilName: 'கேக் திருவிழா',
  tagline: 'Where Every Slice Tells a Story.',
  feePaise: 10000, // ₹100.00 stored in smallest currency unit
  currency: 'INR',
  feeDisplay: '₹100',
  feeDisplayExact: '₹100.00',
  timezone: 'Asia/Kolkata',
  location: 'Kovilpatti, Tamil Nadu',
  announcementDefault:
    'Cake Thiruvila – Kovilpatti | Celebrate the Art of Baking with THEZAR | Register for ₹100',
} as const;
