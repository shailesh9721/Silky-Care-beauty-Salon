import { useState } from 'react';

const links = [['Services', '#services'], ['Gallery', '#gallery'], ['Reviews', '#reviews'], ['Contact', '#book']];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-2xl font-bold tracking-wide text-ruby">
          Silky Care
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="hover:text-ruby">{t}</a>
          ))}
          <a href="#book" className="btn btn-ruby !py-2">Appointment book karein</a>
        </nav>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-gold/40 bg-ivory px-5 py-4 md:hidden" onClick={() => setOpen(false)}>
          {links.map(([t, h]) => (
            <a key={h} href={h}>{t}</a>
          ))}
          <a href="#book" className="btn btn-ruby">Appointment book karein</a>
        </nav>
      )}
    </header>
  );
}
