import { useMemo, useState } from 'react';

export default function Services({ services, onPick }) {
  const cats = useMemo(() => [...new Set(services.map((s) => s.category))], [services]);
  const [cat, setCat] = useState(cats[0]);
  const list = services.filter((s) => s.category === (cats.includes(cat) ? cat : cats[0]));

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-4xl font-semibold text-ruby sm:text-5xl">Hamari services</h2>
      <p className="mt-2 text-ink/70">Category chunein, phir apni pasand ki service book karein.</p>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={c === cat}
            onClick={() => setCat(c)}
            className={`rounded-full border px-5 py-2 transition-colors ${
              c === cat ? 'border-ruby bg-ruby text-ivory' : 'border-ink/20 hover:border-ruby'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-6 divide-y divide-gold/50 border-y border-gold/50">
        {list.map((s) => (
          <li key={s._id} className="flex flex-wrap items-center justify-between gap-3 py-5">
            <div className="max-w-xl">
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="text-ink/70">{s.description}</p>
            </div>
            <div className="flex items-center gap-4">
              {s.price && <span className="font-medium text-ruby">{s.price}</span>}
              <a href="#book" onClick={() => onPick(s.title)} className="btn btn-line !py-2">
                Book karein
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
