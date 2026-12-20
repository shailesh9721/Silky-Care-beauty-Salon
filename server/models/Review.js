import mongoose from 'mongoose';

export default mongoose.model(
  'Review',
  new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true, maxlength: 60 },
      rating: { type: Number, min: 1, max: 5, default: 5 },
      text: { type: String, required: true, trim: true, maxlength: 400 },
      approved: { type: Boolean, default: false }, // admin approve kare tabhi site par dikhega
    },
    { timestamps: true }
  )
);
