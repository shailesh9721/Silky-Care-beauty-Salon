import mongoose from 'mongoose';

export default mongoose.model(
  'Service',
  new mongoose.Schema({
    category: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: String, default: '' }, // e.g. "₹499 se shuru" - khali chhodo to nahi dikhega
    order: { type: Number, default: 0 },
  })
);
