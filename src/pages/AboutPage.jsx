import { Link } from 'react-router-dom';
import { ChevronRight, Target, Eye, ShieldCheck, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import PageShell from '../components/PageShell';
import SafeImage from '../components/SafeImage';
import { COMPANY_INFO, IMAGES, WHY_CHOOSE_ITEMS } from '../data/logisticsData';

const COMMITMENTS = [
  'Clear communication on cargo schedules, routing options, and documentation requirements.',
  'Careful cargo handling and container sealing procedures to preserve consignment integrity.',
  'Responsive operational support from booking inquiry through final destination release.',
  'Direct coordination from our Ibadan operations hub across Nigeria and global trade corridors.',
];

export default function AboutPage() {
  return (
    <PageShell>
      {/* Hero Intro Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-[16px] bg-[#001A38] text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329]">
              About {COMPANY_INFO.name}
            </p>
            <h1 className="mt-3 font-display-condensed text-4xl sm:text-5xl lg:text-[62px] uppercase text-white leading-[0.94] text-balance">
              MOVING YOUR WORLD FORWARD
            </h1>
            <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              Sojworld International Logistics LTD is an international freight, cargo
              transportation, warehousing, and general merchandise company headquartered in Ibadan,
              Oyo State, Nigeria. We connect commercial enterprises, importers, exporters, and
              individual shippers to reliable air, ocean, road, storage, and supply networks.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3.5 rounded-[10px] transition-colors whitespace-nowrap"
            >
              <span>Explore Our Services</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-[10px] transition-colors whitespace-nowrap"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[16px] overflow-hidden min-h-[280px] sm:min-h-[360px] bg-[#0879D1]">
          <SafeImage
            src={IMAGES.containerTerminal}
            alt="International shipping container port terminal with gantry cranes"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Who We Are */}
      <section className="mt-8 sm:mt-12 rounded-[16px] bg-[#F4F7FA] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 rounded-[14px] overflow-hidden h-64 sm:h-80 bg-[#001A38]">
            <SafeImage
              src={IMAGES.warehouseLogistics}
              alt="Organized logistics warehouse operations"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0879D1]">
              Who We Are
            </p>
            <h2 className="mt-2 font-display-condensed text-3xl sm:text-4xl uppercase text-[#09264A] leading-[0.96]">
              DEPENDABLE CARGO LOGISTICS BUILT FOR MODERN TRADE
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#09264A]/80 leading-relaxed">
              Operating from Road 4, Oreofe Estate, Elewi Odo, Lagelu, Iwo Road, Monatan, Akobo,
              Ibadan, Oyo State, Nigeria, Sojworld International Logistics LTD coordinates domestic
              and cross-border freight movements across air, ocean, and overland channels,
              complemented by organized warehousing and general merchandise supply.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#09264A]/80 leading-relaxed">
              Whether a client requires a single urgent air parcel, consolidated ocean container
              capacity, full container load shipping, secure warehouse storage, general merchandise
              supply, or dedicated regional trucking, our operations focus on discipline,
              documentation accuracy, and timely delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-[16px] border border-[#09264A]/10 bg-white p-6 sm:p-9">
          <div className="w-11 h-11 rounded-[10px] bg-[#0879D1]/10 text-[#0879D1] flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="mt-5 font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
            Our Mission
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#09264A]/75 leading-relaxed">
            To deliver fast, dependable, and secure cargo transportation solutions that remove
            friction from regional and international trade, keeping our clients&apos; supply chains
            moving with confidence.
          </p>
        </div>

        <div className="rounded-[16px] border border-[#09264A]/10 bg-white p-6 sm:p-9">
          <div className="w-11 h-11 rounded-[10px] bg-[#FFD329]/30 text-[#09264A] flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="mt-5 font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
            Our Vision
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#09264A]/75 leading-relaxed">
            To be a trusted international logistics partner recognized across Nigeria and global
            shipping corridors for operational precision, cargo safety, and consistent customer
            service.
          </p>
        </div>
      </section>

      {/* Commitment to Customers */}
      <section className="mt-8 sm:mt-10 rounded-[16px] bg-[#0879D1] text-white p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329]">
              <ShieldCheck className="w-4 h-4" />
              <span>Service Standards</span>
            </div>
            <h2 className="mt-2 font-display-condensed text-3xl sm:text-4xl uppercase text-white leading-[0.96]">
              OUR COMMITMENT TO CUSTOMERS
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
              We treat every consignment with structured care, maintaining transparent communication
              with shippers and consignees at every stage of transit.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COMMITMENTS.map((item) => (
              <div
                key={item}
                className="rounded-[12px] bg-white/10 border border-white/15 p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#FFD329] shrink-0 mt-0.5" />
                <p className="text-sm text-white/95 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Sojworld */}
      <section className="mt-10 sm:mt-12 px-1">
        <h2 className="font-display-condensed text-3xl sm:text-4xl uppercase text-[#09264A] leading-[0.96] mb-6">
          WHY CHOOSE SOJWORLD INTERNATIONAL LOGISTICS LTD?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="rounded-[12px] bg-[#F4F7FA] border border-[#09264A]/10 p-6"
            >
              <span className="font-mono text-xs font-semibold text-[#0879D1] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-2 font-display text-xl uppercase text-[#09264A] tracking-wide">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#09264A]/75 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Office Strip */}
      <section className="mt-10 rounded-[16px] bg-[#F4F7FA] border border-[#09264A]/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 text-sm text-[#09264A]/85">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#0879D1] mt-1 shrink-0" />
            <span>{COMPANY_INFO.address}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-[#0879D1] shrink-0 mt-0.5" />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {COMPANY_INFO.phones.map((item) => (
                <a
                  key={item.display}
                  href={item.href}
                  className="font-semibold tabular-nums hover:text-[#0879D1]"
                >
                  {item.display}
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#0879D1] shrink-0" />
            <a
              href={COMPANY_INFO.emailHref}
              className="font-semibold hover:text-[#0879D1] break-all"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
        <Link
          to="/quote"
          className="inline-flex items-center justify-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3.5 rounded-[10px] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Request a Quote</span>
          <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
        </Link>
      </section>
    </PageShell>
  );
}
