import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import TrackingPage from './pages/TrackingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import QuotePage from './pages/QuotePage';
import PageShell from './components/PageShell';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <PageShell>
      <section className="rounded-[16px] bg-[#F4F7FA] p-8 sm:p-14 text-center max-w-2xl mx-auto my-8">
        <h1 className="font-display-condensed text-4xl sm:text-5xl uppercase text-[#09264A]">
          PAGE NOT FOUND
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#09264A]/75">
          The page you are looking for could not be found. Return to the Sojworld homepage or
          explore our logistics services.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3 rounded-[8px] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="bg-[#09264A] hover:bg-[#001A38] text-white font-semibold text-sm px-6 py-3 rounded-[8px] transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/tracking" element={<TrackingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
