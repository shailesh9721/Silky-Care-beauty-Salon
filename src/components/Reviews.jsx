import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { FALLBACK_REVIEWS } from '../data.js';

export default function Reviews() {
  const [list, setList] = useState(FALLBACK_REVIEWS);
  const [form, setForm] = useState({ name: '', rating: 5, text: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.reviews().then((r) => r.length && setList(r)).catch(() => {});
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const r = await api.addReview(form);
      setMsg(r.message);
      setForm({ name: '', rating: 5, text: '' });
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-4xl font-semibold text-ruby sm:text-5xl">Clients kya kehte hain</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[1.3fr_.7fr]">
        <div className="grid gap-6">
          {list.map((r) => (
            <figure key={r._id} className="border-l-4 border-gold pl-5">
              <div className="text-gold" aria-label={`${r.rating} star`}>{'★'.repeat(r.rating)}</div>
              <blockquote className="mt-1 font-display text-2xl leading-snug">“{r.text}”</blockquote>
              <figcaption className="mt-2 text-sm text-ink/70">{r.name}</figcaption>
            </figure>
          ))}
        </div>

        <form onSubmit={submit} className="h-fit rounded-2xl border border-gold/60 bg-white p-6">
          <h3 className="text-2xl font-semibold">Apna review likhein</h3>
          <label className="mt-4 block text-sm">Naam
            <input className="field mt-1" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="mt-3 block text-sm">Rating
            <select className="field mt-1" value={form.rating} onChange={(e) => setForm({ ...form, rating: +e.target.value })}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star</option>)}
            </select>
          </label>
          <label className="mt-3 block text-sm">Aapka anubhav
            <textarea className="field mt-1" rows="3" required maxLength="400" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
          </label>
          <button className="btn btn-ruby mt-4 w-full">Review bhejein</button>
          {msg && <p className="mt-3 text-sm" role="status">{msg}</p>}
        </form>
      </div>
    </section>
  );
}
