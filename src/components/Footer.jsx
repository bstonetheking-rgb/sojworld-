import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/logisticsData';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Tracking', to: '/tracking' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Request a Quote', to: '/quote' },
];

const FOOTER_SERVICES = [
  SERVICES[0],
  SERVICES[1],
  SERVICES[2],
  SERVICES[7],
  SERVICES[8],
].filter(Boolean);

export default function Footer() {
  return (
    <footer className="mt-8 rounded-[14px] bg-[#001A38] text-white px-6 sm:px-10 py-10 sm:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <Link
            to="/"
            className="inline-block font-display text-2xl sm:text-3xl tracking-wider text-white uppercase mb-3"
          >
            {COMPANY_INFO.name}
          </Link>
          <p className="text-sm leading-relaxed text-white/75 max-w-sm">
            Reliable logistics, cargo transportation, warehousing, and general merchandise
            solutions designed to move your business forward.
          </p>
          <div className="mt-6">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-5 py-2.5 rounded-[8px] transition-colors whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-lg tracking-wide uppercase text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-white/75 hover:text-[#FFD329] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-lg tracking-wide uppercase text-white mb-4">
            Our Services
          </h3>
          <ul className="space-y-2.5">
            {FOOTER_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="text-sm text-white/75 hover:text-[#FFD329] transition-colors"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-lg tracking-wide uppercase text-white mb-4">
            Contact Information
          </h3>
          <div className="space-y-4 text-sm text-white/80">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#FFD329] mt-0.5 shrink-0" />
              <div className="flex flex-col gap-1">
                {COMPANY_INFO.phones.map((item) => (
                  <a
                    key={item.display}
                    href={item.href}
                    className="tabular-nums font-medium hover:text-[#FFD329] transition-colors"
                  >
                    {item.display}
                  </a>
                ))}
              </div>
            </div>
            <a
              href={COMPANY_INFO.emailHref}
              className="flex items-start gap-3 hover:text-[#FFD329] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#FFD329] mt-0.5 shrink-0" />
              <span className="font-medium">{COMPANY_INFO.email}</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#FFD329] mt-1 shrink-0" />
              <span className="leading-relaxed">{COMPANY_INFO.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
        <p>© 2026 Sojworld International Logistics LTD. All Rights Reserved.</p>
        <p className="text-white/50">Ibadan, Oyo State, Nigeria</p>
      </div>
    </footer>
  );
}
