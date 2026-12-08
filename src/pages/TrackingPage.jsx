import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Crosshair,
  Search,
  AlertCircle,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Package,
  Truck,
  ShieldCheck,
  Ship,
  Home,
} from 'lucide-react';
import PageShell from '../components/PageShell';
import { COMPANY_INFO } from '../data/logisticsData';

const SHIPMENT_STAGES = [
  {
    id: 'confirmed',
    label: 'Booking Confirmed',
    detail: 'Waybill or Bill of Lading reference issued by dispatch.',
    icon: CheckCircle2,
  },
  {
    id: 'received',
    label: 'Cargo Received at Origin',
    detail: 'Cargo weighed, tallied, and staged for outbound loading.',
    icon: Package,
  },
  {
    id: 'transit',
    label: 'In International / Regional Transit',
    detail: 'Shipment moving via scheduled air, ocean, or road carrier.',
    icon: Ship,
  },
  {
    id: 'customs',
    label: 'Customs & Terminal Clearance',
    detail: 'Inspection, duty assessment, and port release processing.',
    icon: ShieldCheck,
  },
  {
    id: 'dispatch',
    label: 'Out for Final Delivery',
    detail: 'Loaded on local haulage fleet toward receiver address.',
    icon: Truck,
  },
  {
    id: 'delivered',
    label: 'Delivered',
    detail: 'Signed proof of delivery completed at destination.',
    icon: Home,
  },
];

/**
 * Future API integration hook point:
 * Replace this lookup function with a fetch call to your live shipment tracking endpoint.
 */
async function lookupShipmentStatus(trackingCode) {
  const normalized = trackingCode.trim().toUpperCase();
  return {
    found: false,
    reference: normalized,
    message: `No shipment record was found for reference "${normalized}" in the current online registry.`,
  };
}

export default function TrackingPage() {
  const [trackingInput, setTrackingInput] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [lookupResult, setLookupResult] = useState(null);

  const handleTrackSubmit = async (e) => {
    e.preventDefault();
    const cleaned = trackingInput.trim();

    if (!cleaned) {
      setValidationError('Please enter a shipment tracking number before searching.');
      setLookupResult(null);
      return;
    }

    if (!/^[A-Za-z0-9-]{6,30}$/.test(cleaned)) {
      setValidationError(
        'Tracking numbers must be 6 to 30 characters using letters, numbers, or hyphens only.'
      );
      setLookupResult(null);
      return;
    }

    setValidationError('');
    setIsSearching(true);

    try {
      const result = await lookupShipmentStatus(cleaned);
      setLookupResult(result);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <PageShell>
      {/* Tracking Header & Search Panel */}
      <section className="rounded-[16px] bg-[#001A38] text-white p-6 sm:p-10 lg:p-14">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329]">
            <Crosshair className="w-4 h-4" />
            <span>Cargo Status Portal</span>
          </div>

          <h1 className="mt-3 font-display-condensed text-4xl sm:text-5xl lg:text-[62px] uppercase text-white leading-[0.94]">
            TRACK YOUR SHIPMENT
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
            Stay informed about your cargo. Enter your tracking number below to check your shipment
            information.
          </p>

          <form
            onSubmit={handleTrackSubmit}
            noValidate
            className="mt-8 bg-white rounded-[14px] p-2.5 sm:p-3 shadow-lg flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 text-[#09264A]/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => {
                  setTrackingInput(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Enter tracking reference (e.g. SOJ-884120)"
                aria-label="Shipment tracking number"
                className="w-full h-12 sm:h-13 pl-12 pr-4 rounded-[10px] bg-[#F4F7FA] text-[#09264A] placeholder:text-[#09264A]/45 font-mono text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
              />
            </div>

            <button
              type="submit"
              disabled={isSearching}
              className="h-12 sm:h-13 px-7 rounded-[10px] bg-[#FFD329] hover:bg-[#f2c40e] disabled:opacity-70 text-[#09264A] font-bold text-sm uppercase tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSearching ? 'Checking...' : 'TRACK SHIPMENT'}
            </button>
          </form>

          {validationError && (
            <div
              role="alert"
              className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-[#FFD329] bg-white/10 px-4 py-2.5 rounded-[8px]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}
        </div>
      </section>

      {/* Shipment Status Display Area */}
      <section className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-[16px] border border-[#09264A]/10 bg-[#F4F7FA] p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
            Shipment Status
          </h2>

          {!lookupResult ? (
            <div className="mt-5 rounded-[12px] bg-white border border-[#09264A]/10 p-6">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-[#09264A]">
                    Awaiting Tracking Reference
                  </p>
                  <p className="mt-1.5 text-sm text-[#09264A]/75 leading-relaxed">
                    Enter your assigned Sojworld waybill or container reference above to check its
                    current status. Automated live carrier API feeds can be connected directly to
                    this portal.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div
              role="status"
              className="mt-5 rounded-[12px] bg-white border border-[#09264A]/15 p-6"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-mono uppercase text-[#0879D1] font-semibold tabular-nums">
                    Reference: {lookupResult.reference}
                  </p>
                  <h3 className="mt-1 font-semibold text-base text-[#09264A]">
                    Shipment Reference Not Found
                  </h3>
                  <p className="mt-2 text-sm text-[#09264A]/75 leading-relaxed">
                    {lookupResult.message} Live external tracking synchronization is not active on
                    this web portal yet. Please confirm your reference with our dispatch desk for
                    an immediate manual status update.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#09264A]/10 flex flex-wrap gap-3">
                <a
                  href={`${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(
                    `Hello Sojworld International Logistics LTD, please help me check the status of tracking reference: ${lookupResult.reference}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors"
                >
                  <span>Verify via WhatsApp</span>
                </a>
                <a
                  href={`${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(
                    `Shipment Tracking Check: ${lookupResult.reference}`
                  )}`}
                  className="inline-flex items-center gap-2 bg-[#0879D1] hover:bg-[#09264A] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Dispatch</span>
                </a>
                {COMPANY_INFO.phones.map((item) => (
                  <a
                    key={item.display}
                    href={item.href}
                    className="inline-flex items-center gap-2 bg-[#09264A] hover:bg-[#001A38] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#FFD329]" />
                    <span>{item.display}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 text-sm text-[#09264A]/75">
            Need to book a new consignment?{' '}
            <Link to="/quote" className="font-semibold text-[#0879D1] hover:underline">
              Request a shipping quote
            </Link>
            .
          </div>
        </div>

        {/* Shipment Progress Timeline Design */}
        <div className="lg:col-span-7 rounded-[16px] border border-[#09264A]/10 bg-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#09264A]/10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
                Shipment Progress Timeline
              </h2>
              <p className="text-sm text-[#09264A]/70 mt-1">
                Standard operational milestones tracked across Sojworld consignments.
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#0879D1] uppercase whitespace-nowrap">
              6-Stage Protocol
            </span>
          </div>

          <ol className="mt-6 space-y-5">
            {SHIPMENT_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const isLast = index === SHIPMENT_STAGES.length - 1;
              return (
                <li key={stage.id} className="relative flex items-start gap-4">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute left-5 top-10 bottom-[-20px] w-px bg-[#09264A]/15"
                    />
                  )}
                  <div className="w-10 h-10 rounded-[10px] bg-[#F4F7FA] border border-[#09264A]/10 flex items-center justify-center text-[#0879D1] shrink-0 relative z-10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="pt-0.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#0879D1] tabular-nums">
                        0{index + 1}
                      </span>
                      <h3 className="font-semibold text-base text-[#09264A]">{stage.label}</h3>
                    </div>
                    <p className="mt-1 text-sm text-[#09264A]/75 leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </PageShell>
  );
}
