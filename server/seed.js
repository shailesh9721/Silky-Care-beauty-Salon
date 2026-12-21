import 'dotenv/config';
import mongoose from 'mongoose';
import Service from './models/Service.js';
import Review from './models/Review.js';
import dns from 'dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

// NOTE: services aur rates ko salon ki asli list se badal lena (neeche edit karein, phir `npm run seed`).
const services = [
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
].map(([category, title, description], order) => ({ category, title, description, order }));

const reviews = [
  { name: 'Gunjan Gupta', rating: 5, text: 'Makeup bahut accha tha! Poori team aur owner ka bahut shukriya, mera din special bana diya.' },
  // Neeche ke do general sample hain - asli reviews milne par hata dein.
  { name: 'Google reviewer', rating: 5, text: 'Staff bahut helpful aur friendly hai. Makeup ke liye zaroor jaayein.' },
  { name: 'Google reviewer', rating: 5, text: 'Saaf-suthra parlour aur achhi service. Dobara aaungi!' },
].map((r) => ({ ...r, approved: true }));

await mongoose.connect(process.env.MONGODB_URI);
await Service.deleteMany({});
await Review.deleteMany({ approved: true });
await Service.insertMany(services);
await Review.insertMany(reviews);
console.log('Seed ho gaya: services aur reviews daal diye.');
await mongoose.disconnect();
