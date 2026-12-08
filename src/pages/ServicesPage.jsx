import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowUpRight, Wrench } from 'lucide-react';
import PageShell from '../components/PageShell';
import SafeImage from '../components/SafeImage';
import { SERVICES } from '../data/logisticsData';

const CATEGORIES = [
  { id: 'all', label: 'All Solutions' },
  { id: 'air-sea', label: 'Air & Ocean Freight' },
  { id: 'land-handling', label: 'Road & Handling' },
  { id: 'supply-chain', label: 'Forwarding & Trade' },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <PageShell>
      {/* Page Header Banner */}
      <section className="rounded-[16px] bg-[#F4F7FA] p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0879D1]">
              <Wrench className="w-4 h-4" />
              <span>Service &amp; Supports</span>
            </div>
            <h1 className="mt-3 font-display-condensed text-4xl sm:text-5xl lg:text-[58px] uppercase text-[#09264A] leading-[0.94] text-balance">
              OUR LOGISTICS SOLUTIONS
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#09264A]/75 leading-relaxed">
              Sojworld International Logistics LTD delivers structured air, ocean, road,
              warehousing, commercial merchandise supply, and port-to-warehouse freight operations
              tailored for importers, exporters, and growing businesses.
            </p>
          </div>

          <Link
            to="/quote"
            className="inline-flex items-center justify-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-6 py-3.5 rounded-[10px] transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <span>Request a Quote</span>
            <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter logistics services by category"
          className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-[10px] border border-[#09264A]/10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-[8px] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#09264A] text-white'
                    : 'text-[#09264A]/75 hover:text-[#09264A] hover:bg-[#F4F7FA]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Service Cards Grid */}
      <section aria-label="Services Directory" className="mt-8 sm:mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              className="group rounded-[16px] border border-[#09264A]/10 bg-white overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-lg"
            >
              <Link
                to={`/services/${service.slug}`}
                className="relative block h-52 overflow-hidden bg-[#001A38]"
              >
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#001A38]/55 via-transparent to-transparent"
                />
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl uppercase text-[#09264A] tracking-wide leading-tight">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#09264A]/75 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#09264A]/10 flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 bg-[#0879D1] hover:bg-[#09264A] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors whitespace-nowrap"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/quote?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#09264A]/70 hover:text-[#0879D1] transition-colors whitespace-nowrap"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
