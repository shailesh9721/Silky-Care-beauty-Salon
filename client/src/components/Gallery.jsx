import { useEffect, useState } from 'react';
import { PHOTOS } from '../data.js';

export default function Gallery() {
  const [i, setI] = useState(null);

  useEffect(() => {
    if (i === null) return;
    const k = (e) => {
      if (e.key === 'Escape') setI(null);
      if (e.key === 'ArrowRight') setI((n) => (n + 1) % PHOTOS.length);
      if (e.key === 'ArrowLeft') setI((n) => (n - 1 + PHOTOS.length) % PHOTOS.length);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [i]);

  const layout = ['row-span-2', 'col-span-2', 'row-span-2', '', ''];

  return (
    <section id="gallery" className="bg-ruby py-16 text-ivory">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-4xl font-semibold sm:text-5xl">Salon aur hamara kaam</h2>
        <p className="mt-2 text-ivory/80">Photo par tap karke bada dekhein.</p>
        <div className="mt-8 grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4">
          {PHOTOS.map((p, n) => (
            <button
              key={p.src}
              onClick={() => setI(n)}
              className={`group relative overflow-hidden rounded-xl ${layout[n]}`}
              aria-label={`${p.cap} bada karke dekhein`}
            >
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-8 text-left text-sm">
                {p.cap}
              </span>
            </button>
          ))}
        </div>
      </div>

      {i !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setI(null)}
        >
          <img src={PHOTOS[i].src} alt={PHOTOS[i].alt} className="max-h-full max-w-full rounded-lg" />
          <button className="absolute right-4 top-4 text-3xl" aria-label="Band karein">✕</button>
        </div>
      )}
    </section>
  );
}
