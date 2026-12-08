import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Wrench,
  ChevronRight,
  ArrowRight,
  Plane,
  Ship,
  Truck,
  Phone,
  MapPin,
  Mail,
  Crosshair,
} from 'lucide-react';
import PageShell from '../components/PageShell';
import Navbar from '../components/Navbar';
import SafeImage from '../components/SafeImage';
import {
  COMPANY_INFO,
  IMAGES,
  SERVICES,
  WHY_CHOOSE_ITEMS,
  GLOBAL_CAPABILITIES,
  SHIPPING_PROCESS,
} from '../data/logisticsData';

const SOLUTION_SLUGS = [
  'road-transportation',
  'cargo-handling',
  'warehousing-distribution',
  'general-merchandise',
];

export default function HomePage() {
  const featuredSolutions = SERVICES.filter((s) => SOLUTION_SLUGS.includes(s.slug));

  return (
    <PageShell showSubpageNav={false}>
      {/* HERO SECTION WITH INTEGRATED TRANSLUCENT NAVBAR */}
      <section className="relative rounded-[14px] overflow-hidden bg-[#001A38] min-h-[500px] sm:min-h-[560px] lg:h-[600px] flex flex-col justify-between">
        <SafeImage
          src={IMAGES.heroTruck}
          alt="Red semi-truck transporting shipping containers beneath a cargo terminal crane"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Contrast Scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#001A38]/85 via-[#001A38]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"
        />

        {/* Floating Top Navigation Bar inside Hero */}
        <Navbar variant="hero" />

        {/* Hero Copy Overlay */}
        <div className="relative z-10 px-5 sm:px-9 lg:px-12 pb-7 sm:pb-10 pt-10 flex flex-col justify-end flex-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <h1 className="font-display-condensed text-[42px] sm:text-[62px] lg:text-[78px] xl:text-[86px] uppercase text-white leading-[0.94] tracking-[0.01em] text-balance">
              BRINGING THE WORLD
              <br />
              CLOSER, ONE DELIVERY
              <br />
              AT A TIME
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-12 text-sm sm:text-base text-white/90 font-medium max-w-sm leading-relaxed"
          >
            Fast, dependable, and most secure shipping solutions for your cargo.
          </motion.p>
        </div>
      </section>

      {/* HOMEPAGE SERVICE PREVIEW — 3-COLUMN COMPOSITION */}
      <section aria-label="Featured Freight Services" className="mt-7 sm:mt-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-4 flex flex-col justify-between py-2 sm:py-3 lg:pr-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#09264A]">
                <Wrench className="w-4 h-4 text-[#0879D1]" strokeWidth={2} />
                <span>Service &amp; Supports</span>
              </div>

              <h2 className="mt-4 font-display-condensed text-[40px] sm:text-[48px] xl:text-[54px] uppercase text-[#09264A] leading-[0.95] text-balance">
                FAST PRECISION
                <br />
                CARGO DELIVERY
                <br />
                FOR EVERYONE
              </h2>
            </div>

            <div className="mt-7 lg:mt-8">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3.5 rounded-[10px] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>
            </div>
          </div>

          {/* Middle Service Card — Charter Air Freight */}
          <div className="lg:col-span-4">
            <Link
              to="/services/air-freight"
              className="group relative block rounded-[16px] overflow-hidden bg-gradient-to-b from-[#0879D1] to-[#1688E8] min-h-[340px] sm:min-h-[380px] lg:h-full shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879D1]"
            >
              <SafeImage
                src={IMAGES.airFreight}
                alt="Commercial cargo aircraft flying through bright blue sky"
                className="w-full h-full min-h-[340px] sm:min-h-[380px] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0879D1]/70 via-transparent to-black/15"
              />
              <div className="absolute inset-x-0 top-0 p-6 sm:p-7 text-center">
                <h3 className="font-display-condensed text-[30px] sm:text-[34px] uppercase text-white tracking-wide leading-none">
                  CHARTER AIR FREIGHT
                </h3>
              </div>
            </Link>
          </div>

          {/* Right Service Card — Continental Ocean Freight */}
          <div className="lg:col-span-4">
            <Link
              to="/services/ocean-freight"
              className="group relative block rounded-[16px] overflow-hidden bg-gradient-to-b from-[#0879D1] to-[#1688E8] min-h-[340px] sm:min-h-[380px] lg:h-full shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879D1]"
            >
              <SafeImage
                src={IMAGES.oceanFreight}
                alt="Blue ocean shipping container lifted by a port crane"
                className="w-full h-full min-h-[340px] sm:min-h-[380px] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0879D1]/80 via-[#0879D1]/20 to-black/20"
              />
              <div className="absolute inset-x-0 top-0 p-6 sm:p-7 text-right">
                <h3 className="font-display-condensed text-[30px] sm:text-[34px] uppercase text-white tracking-wide leading-[0.96]">
                  CONTINENTAL
                  <br />
                  OCEAN FREIGHT
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-white/95 font-medium max-w-[210px] ml-auto leading-snug">
                  One customer can fill a full container load.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 1: WHY CHOOSE SOJWORLD INTERNATIONAL LOGISTICS? */}
      <section className="mt-10 sm:mt-14 rounded-[16px] bg-[#F4F7FA] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0879D1] mb-2">
              Operational Reliability
            </p>
            <h2 className="font-display-condensed text-3xl sm:text-4xl lg:text-[44px] uppercase text-[#09264A] leading-[0.96] text-balance">
              WHY CHOOSE SOJWORLD INTERNATIONAL LOGISTICS?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#09264A]/75 leading-relaxed">
              Every shipment requires disciplined scheduling, clean documentation, and secure
              handling from collection point to final destination.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="bg-white rounded-[12px] border border-[#09264A]/10 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#0879D1] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-xl sm:text-2xl uppercase text-[#09264A] tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#09264A]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: OUR LOGISTICS SOLUTIONS */}
      <section className="mt-10 sm:mt-14 px-1 sm:px-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0879D1] mb-2">
              Comprehensive Freight Portfolio
            </p>
            <h2 className="font-display-condensed text-3xl sm:text-4xl lg:text-[44px] uppercase text-[#09264A] leading-[0.96]">
              OUR LOGISTICS SOLUTIONS
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0879D1] hover:text-[#09264A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore All {SERVICES.length} Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {featuredSolutions.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group rounded-[14px] overflow-hidden border border-[#09264A]/10 bg-white flex flex-col transition-shadow duration-200 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden bg-[#001A38]">
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl uppercase text-[#09264A] tracking-wide">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#09264A]/75 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0879D1] group-hover:text-[#09264A] transition-colors">
                  <span>Learn More</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: OUR GLOBAL SHIPPING CAPABILITIES */}
      <section className="mt-10 sm:mt-14 rounded-[16px] bg-[#001A38] text-white p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329] mb-2">
              Multi-Modal Network
            </p>
            <h2 className="font-display-condensed text-3xl sm:text-4xl lg:text-[44px] uppercase text-white leading-[0.96] text-balance">
              OUR GLOBAL SHIPPING CAPABILITIES
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
              From Ibadan across Nigeria to global maritime ports and aviation hubs, Sojworld
              International Logistics LTD aligns air, ocean, and road capacity around your cargo
              schedule.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/tracking"
                className="inline-flex items-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-5 py-3 rounded-[8px] transition-colors whitespace-nowrap"
              >
                <Crosshair className="w-4 h-4" />
                <span>Track Shipment</span>
              </Link>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3 rounded-[8px] transition-colors whitespace-nowrap"
              >
                <span>Request Quote</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {GLOBAL_CAPABILITIES.map((cap, index) => {
              const Icon = index === 0 ? Plane : index === 1 ? Ship : Truck;
              return (
                <div
                  key={cap.mode}
                  className="rounded-[12px] bg-white/[0.06] border border-white/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-[8px] bg-[#0879D1]/30 flex items-center justify-center text-[#FFD329] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#FFD329]">
                      {cap.mode}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl uppercase text-white tracking-wide leading-tight">
                      {cap.headline}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/75 leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW OUR SHIPPING PROCESS WORKS */}
      <section className="mt-10 sm:mt-14 px-1 sm:px-2">
        <div className="mb-7 sm:mb-9">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0879D1] mb-2">
            Structured Dispatch Workflow
          </p>
          <h2 className="font-display-condensed text-3xl sm:text-4xl lg:text-[44px] uppercase text-[#09264A] leading-[0.96]">
            HOW OUR SHIPPING PROCESS WORKS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SHIPPING_PROCESS.map((item) => (
            <div
              key={item.step}
              className="rounded-[12px] bg-[#F4F7FA] border border-[#09264A]/10 p-6"
            >
              <div className="w-10 h-10 rounded-[8px] bg-[#0879D1] text-white font-mono text-sm font-semibold flex items-center justify-center tabular-nums">
                {item.step}
              </div>
              <h3 className="mt-4 font-display text-xl sm:text-2xl uppercase text-[#09264A] tracking-wide">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#09264A]/75 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: CONTACT AND REQUEST A QUOTE */}
      <section className="mt-10 sm:mt-14 rounded-[16px] bg-[#F4F7FA] border border-[#09264A]/10 p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0879D1] mb-2">
              Ready to Dispatch
            </p>
            <h2 className="font-display-condensed text-3xl sm:text-4xl lg:text-[46px] uppercase text-[#09264A] leading-[0.95] text-balance">
              MOVE YOUR CARGO WITH {COMPANY_INFO.shortName}
            </h2>
            <div className="mt-5 space-y-2.5 text-sm sm:text-base text-[#09264A]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {COMPANY_INFO.phones.map((item) => (
                    <a
                      key={item.display}
                      href={item.href}
                      className="font-semibold text-[#09264A] hover:text-[#0879D1] tabular-nums"
                    >
                      {item.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0879D1] shrink-0" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-semibold text-[#09264A] hover:text-[#0879D1] break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-4 rounded-[10px] transition-colors whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#09264A] hover:bg-[#001A38] text-white font-semibold text-sm px-6 py-4 rounded-[10px] transition-colors whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
