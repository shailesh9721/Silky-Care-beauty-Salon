export const PHONE = '919415339241';
export const PHONE_DISPLAY = '+91 94153 39241';
export const ADDRESS = '1st floor, Jalkal Building, Fine Dresses ke upar, Golghar, Gorakhpur, UP 273001';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Silky+Care+Jalkal+Building+Golghar+Gorakhpur';
export const OPEN_MIN = 10 * 60 + 30; // 10:30 AM
export const CLOSE_MIN = 20 * 60; // 8:00 PM

export const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

// Server na chale to bhi site dikhe, isliye fallback data
export const FALLBACK_SERVICES = [
  ['Makeup', 'Bridal Makeup', 'Dulhan ke liye poora look: makeup, hairstyle aur dupatta setting'],
  ['Makeup', 'Party Makeup', 'Shaadi, engagement ya function ke liye glam look'],
  ['Makeup', 'HD Makeup', 'Camera aur photoshoot ke liye saaf, flawless finish'],
  ['Hair', 'Haircut & Styling', 'Aapke face ke hisaab se cut aur styling'],
  ['Hair', 'Hair Colour', 'Global colour, highlights aur touch-up'],
  ['Hair', 'Hair Spa', 'Rookhe baalon ke liye nourishing treatment'],
  ['Skin', 'Facial', 'Skin type ke hisaab se glow facial'],
  ['Skin', 'Cleanup & Bleach', 'Jaldi fresh look ke liye'],
  ['Skin', 'Waxing & Threading', 'Saaf-suthra aur hygienic service'],
  ['Hands & Feet', 'Manicure', 'Naram, sundar haath'],
  ['Hands & Feet', 'Pedicure', 'Relaxing foot care'],
  ['Hands & Feet', 'Nail Art', 'Naye designs aur nail extensions'],
].map(([category, title, description], i) => ({ _id: 'f' + i, category, title, description }));

export const FALLBACK_REVIEWS = [
  { _id: 'r1', name: 'Gunjan Gupta', rating: 5, text: 'Makeup bahut accha tha! Poori team aur owner ka bahut shukriya, mera din special bana diya.' },
  { _id: 'r2', name: 'Google reviewer', rating: 5, text: 'Staff bahut helpful aur friendly hai. Makeup ke liye zaroor jaayein.' },
];

export const PHOTOS = [
  { src: '/images/bridal-red.jpg', alt: 'Laal lehenge mein bridal makeup', cap: 'Bridal makeup' },
  { src: '/images/salon-interior.jpg', alt: 'Silky Care salon ka andar ka hissa', cap: 'Hamara salon' },
  { src: '/images/bridal-maroon.jpg', alt: 'Maroon lehenge mein dulhan', cap: 'Bridal look' },
  { src: '/images/party-look.jpg', alt: 'Party makeup aur hairstyle', cap: 'Party look' },
  { src: '/images/festive-look.jpg', alt: 'Festive saree look', cap: 'Festive look' },
];

export const TIME_SLOTS = (() => {
  const s = [];
  for (let m = OPEN_MIN; m < CLOSE_MIN; m += 30) {
    const h = Math.floor(m / 60), mm = m % 60;
    s.push(`${h > 12 ? h - 12 : h}:${mm ? '30' : '00'} ${h >= 12 ? 'PM' : 'AM'}`);
  }
  return s;
})();
