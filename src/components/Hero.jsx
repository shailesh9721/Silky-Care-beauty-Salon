import { useEffect, useState } from 'react';
import { OPEN_MIN, CLOSE_MIN, PHONE, PHONE_DISPLAY } from '../data.js';

function useOpen() {
  const calc = () => {
    const d = new Date(), m = d.getHours() * 60 + d.getMinutes();
    return m >= OPEN_MIN && m < CLOSE_MIN;
  };
  const [open, setOpen] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setOpen(calc()), 60000);
    return () => clearInterval(t);
  }, []);
  return open;
}

export default function Hero() {
  const open = useOpen();
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.15fr_.85fr] md:py-20">
      <div>
        <p className="mb-5 inline-flex items-center gap-2 text-sm">
          <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-[#1fa855]' : 'bg-ink/30'}`} />
          {open ? 'Abhi khula hai, shaam 8 baje tak' : 'Abhi band hai, subah 10:30 baje khulega'}
        </p>
        <h1 className="text-5xl font-semibold leading-[1.05] text-ruby sm:text-6xl lg:text-7xl">
          Shaadi ho ya party, aapka look yahin banta hai
        </h1>
        <p className="mt-6 max-w-lg text-lg text-ink/75">
          Silky Care Beauty Salon, Golghar, Gorakhpur. Bridal makeup, hair, skin aur nail care, ladies ke liye.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#book" className="btn btn-wa">WhatsApp par book karein</a>
          <a href={`tel:+${PHONE}`} className="btn btn-line">Call: {PHONE_DISPLAY}</a>
        </div>
        <p className="mt-8 text-sm text-ink/70">
          Google par 4.7 rating, 537 reviews. Hafte ke saaton din khula.
        </p>
      </div>
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border-2 border-gold" aria-hidden="true" />
        <img
          src="/images/bridal-red.jpg"
          alt="Silky Care mein bridal makeup kiye hue dulhan"
          className="relative aspect-[3/4] w-full rounded-t-[999px] rounded-b-2xl object-cover"
        />
      </div>
    </section>
  );
}
