import { Router } from 'express';
import Booking from '../models/Booking.js';
import Service from '../models/Service.js';
import Review from '../models/Review.js';

const router = Router();

const admin = (req, res, next) =>
  req.get('x-admin-key') && req.get('x-admin-key') === process.env.ADMIN_KEY
    ? next()
    : res.status(401).json({ error: 'Admin key galat hai' });

const wrap = (fn) => (req, res) => fn(req, res).catch((e) => {
  console.error(e);
  res.status(e.name === 'ValidationError' ? 400 : 500).json({ error: e.message });
});

// ---- public ----
router.get('/services', wrap(async (_req, res) => {
  res.json(await Service.find().sort({ order: 1 }));
}));

router.get('/reviews', wrap(async (_req, res) => {
  res.json(await Review.find({ approved: true }).sort({ createdAt: -1 }).limit(20));
}));

router.post('/reviews', wrap(async (req, res) => {
  const { name, rating, text } = req.body;
  await Review.create({ name, rating, text, approved: false });
  res.status(201).json({ ok: true, message: 'Review mil gaya, approve hone ke baad dikhega.' });
}));

router.post('/bookings', wrap(async (req, res) => {
  const { name, phone, service, date, time, note } = req.body;
  if (!/^[6-9]\d{9}$/.test(String(phone || '').replace(/\D/g, '').slice(-10)))
    return res.status(400).json({ error: '10 digit ka sahi mobile number daalein' });
  if (new Date(date + 'T23:59:59') < new Date())
    return res.status(400).json({ error: 'Aaj ya aage ki date chunein' });
  const booking = await Booking.create({ name, phone, service, date, time, note });
  res.status(201).json(booking);
}));

// ---- admin ----
router.get('/admin/bookings', admin, wrap(async (_req, res) => {
  res.json(await Booking.find().sort({ createdAt: -1 }).limit(200));
}));

router.patch('/admin/bookings/:id', admin, wrap(async (req, res) => {
  const b = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  res.json(b);
}));

router.get('/admin/reviews', admin, wrap(async (_req, res) => {
  res.json(await Review.find({ approved: false }).sort({ createdAt: -1 }));
}));

router.patch('/admin/reviews/:id/approve', admin, wrap(async (req, res) => {
  res.json(await Review.findByIdAndUpdate(req.params.id, { approved: true }, { new: true }));
}));

router.delete('/admin/reviews/:id', admin, wrap(async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
}));

export default router;
