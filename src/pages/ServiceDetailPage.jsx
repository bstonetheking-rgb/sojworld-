import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronRight, PackageCheck, Phone } from 'lucide-react';
import PageShell from '../components/PageShell';
import SafeImage from '../components/SafeImage';
import { COMPANY_INFO, SERVICES } from '../data/logisticsData';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return (
      <PageShell>
        <section className="rounded-[16px] bg-[#F4F7FA] p-8 sm:p-14 text-center max-w-2xl mx-auto my-8">
          <h1 className="font-display-condensed text-4xl uppercase text-[#09264A]">
            SERVICE NOT FOUND
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#09264A]/75">
            The logistics service page you requested is unavailable. Browse our complete list of
            freight and cargo services below.
          </p>
          <div className="mt-6">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3 rounded-[8px] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Services</span>
            </Link>
          </div>
        </section>
      </PageShell>
    );
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <PageShell>
      {/* Back Breadcrumb */}
      <div className="mb-5">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0879D1] hover:text-[#09264A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services</span>
        </Link>
      </div>

      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-[16px] bg-[#001A38] text-white p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329]">
              Sojworld Logistics Capability
            </p>
            <h1 className="mt-3 font-display-condensed text-4xl sm:text-5xl lg:text-[56px] uppercase text-white leading-[0.94] text-balance">
              {service.displayTitle}
            </h1>
            <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {service.fullDescription}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/quote?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3.5 rounded-[10px] transition-colors whitespace-nowrap"
            >
              <span>Request Quote for {service.title}</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
            {COMPANY_INFO.phones.map((item) => (
              <a
                key={item.display}
                href={item.href}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-[10px] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FFD329]" />
                <span>{item.display}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[16px] overflow-hidden min-h-[280px] sm:min-h-[340px] bg-[#0879D1]">
          <SafeImage
            src={service.image}
            alt={service.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Operational Scope & Cargo Types */}
      <section className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-[16px] bg-[#F4F7FA] p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
            Operational Highlights
          </h2>
          <ul className="mt-5 space-y-4">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-[#09264A]/85 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-[16px] border border-[#09264A]/10 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#0879D1]">
            <PackageCheck className="w-5 h-5" />
            <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
              Cargo Handled
            </h2>
          </div>
          <ul className="mt-5 space-y-3">
            {service.cargoTypes.map((cargo) => (
              <li
                key={cargo}
                className="rounded-[10px] bg-[#F4F7FA] px-4 py-3 text-sm font-medium text-[#09264A]"
              >
                {cargo}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service Execution Workflow */}
      <section className="mt-8 sm:mt-10 rounded-[16px] bg-[#F4F7FA] p-6 sm:p-8">
        <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
          Standard Execution Workflow
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.leadSteps.map((step, index) => (
            <div
              key={step}
              className="rounded-[12px] bg-white border border-[#09264A]/10 p-5"
            >
              <span className="font-mono text-xs font-semibold text-[#0879D1] tabular-nums">
                0{index + 1}
              </span>
              <p className="mt-2 text-sm font-semibold text-[#09264A] leading-snug">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Services */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
            Explore Other Solutions
          </h2>
          <Link
            to="/services"
            className="text-sm font-semibold text-[#0879D1] hover:text-[#09264A] transition-colors"
          >
            View All Services
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherServices.map((rel) => (
            <Link
              key={rel.slug}
              to={`/services/${rel.slug}`}
              className="group rounded-[14px] border border-[#09264A]/10 bg-white p-5 hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-xl uppercase text-[#09264A]">{rel.title}</h3>
                <p className="mt-2 text-sm text-[#09264A]/75 leading-relaxed">
                  {rel.shortDescription}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0879D1] group-hover:text-[#09264A]">
                <span>Learn More</span>
                <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
