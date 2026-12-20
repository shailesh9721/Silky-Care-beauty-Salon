import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { ADDRESS, MAPS_URL, PHONE, PHONE_DISPLAY, TIME_SLOTS, waLink } from '../data.js';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const DAYS = ['Ravivar', 'Somvar', 'Mangalvar', 'Budhvar', 'Guruvar', 'Shukravar', 'Shanivar'];

export default function Booking({ services, pick }) {
  const [f, setF] = useState({ name: '', phone: '', service: '', date: today(), time: TIME_SLOTS[0], note: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (pick) setF((x) => ({ ...x, service: pick }));
  }, [pick]);
  useEffect(() => {
    setF((x) => (x.service ? x : { ...x, service: services[0]?.title || '' }));
  }, [services]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text =
      `Namaste Silky Care! 🌸\nMain appointment book karna chahti hoon.\n\n` +
      `Naam: ${f.name}\nMobile: ${f.phone}\nService: ${f.service}\nDate: ${f.date}\nTime: ${f.time}` +
      (f.note ? `\nNote: ${f.note}` : '');

    // WhatsApp turant kholein (popup block na ho), saath mein database mein save karein
    window.open(waLink(text), '_blank');
    setBusy(true);
    api
      .addBooking(f)
      .then(() => setStatus({ type: 'ok', text: 'Booking save ho gayi. WhatsApp par message bhej dein, hum confirm kar denge.' }))
      .catch((err) => setStatus({ type: 'err', text: err.message }))
      .finally(() => setBusy(false));
  };

  return (
    <section id="book" className="bg-ivy py-16 text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.1fr_.9fr]">
        <form onSubmit={submit} className="rounded-2xl bg-ivory p-6 text-ink sm:p-8">
          <h2 className="text-4xl font-semibold text-ruby">Appointment book karein</h2>
          <p className="mt-1 text-ink/70">Form bharte hi WhatsApp khul jayega, message pehle se likha hua.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm">Aapka naam
              <input className="field mt-1" required value={f.name} onChange={set('name')} placeholder="Priya Sharma" />
            </label>
            <label className="text-sm">Mobile number
              <input className="field mt-1" required inputMode="numeric" pattern="[0-9 +]{10,14}" value={f.phone} onChange={set('phone')} placeholder="98XXXXXXXX" />
            </label>
            <label className="text-sm sm:col-span-2">Service
              <select className="field mt-1" value={f.service} onChange={set('service')}>
                {services.map((s) => <option key={s._id}>{s.title}</option>)}
              </select>
            </label>
            <label className="text-sm">Date
              <input type="date" className="field mt-1" required min={today()} value={f.date} onChange={set('date')} />
            </label>
            <label className="text-sm">Time
              <select className="field mt-1" value={f.time} onChange={set('time')}>
                {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="text-sm sm:col-span-2">Koi khaas baat (zaroori nahi)
              <textarea className="field mt-1" rows="2" maxLength="300" value={f.note} onChange={set('note')} />
            </label>
          </div>

          <button disabled={busy} className="btn btn-wa mt-6 w-full disabled:opacity-60">
            WhatsApp par bhejein
          </button>
          {status.text && (
            <p role="status" className={`mt-3 text-sm ${status.type === 'err' ? 'text-ruby' : 'text-ivy'}`}>{status.text}</p>
          )}
        </form>

        <div>
          <h3 className="text-3xl font-semibold text-gold-light">Hum yahan hain</h3>
          <p className="mt-3">{ADDRESS}</p>
          <p className="mt-3">
            Phone: <a className="underline" href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a>
          </p>
          <table className="mt-5 w-full text-sm">
            <tbody>
              {DAYS.map((d, i) => (
                <tr key={d} className={`border-b border-ivory/20 ${i === new Date().getDay() ? 'font-semibold text-gold-light' : ''}`}>
                  <td className="py-2">{d}</td>
                  <td className="py-2 text-right">10:30 AM se 8:00 PM</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn mt-6 border border-gold-light text-gold-light hover:bg-gold-light hover:text-ink">
            Google Maps par dekhein
          </a>
        </div>
      </div>
    </section>
  );
}
