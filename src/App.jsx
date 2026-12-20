import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Gallery from './components/Gallery.jsx';
import Reviews from './components/Reviews.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';
import Admin from './components/Admin.jsx';
import { api } from './api.js';
import { FALLBACK_SERVICES } from './data.js';

export default function App() {
  const [route, setRoute] = useState(window.location.hash);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [pick, setPick] = useState('');

  useEffect(() => {
    const on = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  useEffect(() => {
    api.services().then((s) => s.length && setServices(s)).catch(() => {});
  }, []);

  if (route === '#/admin') return <Admin />;

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services services={services} onPick={setPick} />
        <Gallery />
        <Reviews />
        <Booking services={services} pick={pick} />
      </main>
      <Footer />
      <a
        href="#book"
        aria-label="Appointment book karein"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#1fa855] text-2xl text-white shadow-lg"
      >
        💬
      </a>
    </>
  );
}
