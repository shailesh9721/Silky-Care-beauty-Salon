import { useState } from 'react';
import { api } from '../api.js';

const colors = { pending: 'bg-gold-light', confirmed: 'bg-green-200', cancelled: 'bg-red-200' };

export default function Admin() {
  const [key, setKey] = useState(sessionStorage.getItem('adminKey') || '');
  const [bookings, setBookings] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [err, setErr] = useState('');

  const load = async (k = key) => {
    setErr('');
    try {
      const [b, r] = await Promise.all([api.bookings(k), api.pendingReviews(k)]);
      setBookings(b);
      setReviews(r);
      sessionStorage.setItem('adminKey', k);
    } catch (e) {
      setBookings(null);
      setErr(e.message);
    }
  };

  const status = async (id, s) => {
    const upd = await api.setStatus(key, id, s);
    setBookings((list) => list.map((b) => (b._id === id ? upd : b)));
  };
  const approve = async (id) => { await api.approveReview(key, id); setReviews((l) => l.filter((r) => r._id !== id)); };
  const remove = async (id) => { await api.deleteReview(key, id); setReviews((l) => l.filter((r) => r._id !== id)); };

  return (
    <main className="mx-auto max-w-5xl p-5">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-semibold text-ruby">Salon admin</h1>
        <a href="#top" className="underline">Website par wapas</a>
      </div>

      {!bookings ? (
        <form onSubmit={(e) => { e.preventDefault(); load(); }} className="mt-6 flex max-w-md gap-2">
          <input type="password" className="field" placeholder="Admin key" value={key} onChange={(e) => setKey(e.target.value)} />
          <button className="btn btn-ruby">Kholein</button>
        </form>
      ) : (
        <>
          <h2 className="mt-8 text-2xl font-semibold">Bookings ({bookings.length})</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead><tr className="border-b border-ink/20"><th className="py-2">Naam</th><th>Mobile</th><th>Service</th><th>Date, time</th><th>Status</th></tr></thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id} className="border-b border-ink/10 align-top">
                    <td className="py-2">{b.name}{b.note && <div className="text-xs text-ink/60">{b.note}</div>}</td>
                    <td><a className="underline" href={`tel:${b.phone}`}>{b.phone}</a></td>
                    <td>{b.service}</td>
                    <td>{b.date}, {b.time}</td>
                    <td>
                      <select value={b.status} onChange={(e) => status(b._id, e.target.value)} className={`rounded px-2 py-1 ${colors[b.status]}`}>
                        <option value="pending">pending</option>
                        <option value="confirmed">confirmed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!bookings.length && <p className="py-6 text-ink/60">Abhi koi booking nahi aayi.</p>}
          </div>

          <h2 className="mt-10 text-2xl font-semibold">Approve hone wale reviews ({reviews.length})</h2>
          <ul className="mt-3 grid gap-3">
            {reviews.map((r) => (
              <li key={r._id} className="rounded-lg border border-ink/15 bg-white p-4">
                <p>{'★'.repeat(r.rating)} {r.text}</p>
                <p className="text-sm text-ink/60">{r.name}</p>
                <div className="mt-2 flex gap-2">
                  <button onClick={() => approve(r._id)} className="btn btn-ruby !py-1.5">Approve</button>
                  <button onClick={() => remove(r._id)} className="btn btn-line !py-1.5">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      {err && <p className="mt-4 text-ruby" role="alert">{err}</p>}
    </main>
  );
}
