import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
  Mail,
  FileSpreadsheet,
} from 'lucide-react';
import PageShell from '../components/PageShell';
import { COMPANY_INFO, SERVICES } from '../data/logisticsData';

const INITIAL_QUOTE = {
  fullName: '',
  phone: '',
  email: '',
  pickupLocation: '',
  deliveryDestination: '',
  cargoType: '',
  shippingMethod: '',
  estimatedWeight: '',
  additionalInfo: '',
};

const CARGO_TYPES = [
  'General Commercial Goods',
  'General Merchandise',
  'Warehoused Inventory / Palletized Stock',
  'Containerized Cargo (FCL / LCL)',
  'Industrial Machinery & Equipment',
  'Electronics & High-Value Parcels',
  'Agricultural / Bulk Commodities',
  'Personal Effects & Relocation',
  'Other Cargo',
];

export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_QUOTE);
  const [errors, setErrors] = useState({});
  const [quoteSummary, setQuoteSummary] = useState(null);

  useEffect(() => {
    const preselected = searchParams.get('service');
    if (preselected) {
      setForm((prev) => ({ ...prev, shippingMethod: preselected }));
    }
  }, [searchParams]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d+]/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.pickupLocation.trim()) {
      next.pickupLocation = 'Please enter the cargo pickup location.';
    }
    if (!form.deliveryDestination.trim()) {
      next.deliveryDestination = 'Please enter the delivery destination.';
    }
    if (!form.cargoType) {
      next.cargoType = 'Please select the cargo type.';
    }
    if (!form.shippingMethod) {
      next.shippingMethod = 'Please choose a shipping method.';
    }
    const weightVal = Number(form.estimatedWeight);
    if (!form.estimatedWeight.trim() || Number.isNaN(weightVal) || weightVal <= 0) {
      next.estimatedWeight = 'Please enter a valid estimated weight in kg (greater than 0).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setQuoteSummary(null);
      return;
    }

    setErrors({});
    setQuoteSummary({ ...form });
  };

  const buildWhatsAppQuoteLink = (data) => {
    const text = [
      `Hello Sojworld International Logistics LTD, I would like to request a shipping quote:`,
      `Full Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Pickup Location: ${data.pickupLocation}`,
      `Delivery Destination: ${data.deliveryDestination}`,
      `Cargo Type: ${data.cargoType}`,
      `Shipping Method: ${data.shippingMethod}`,
      `Estimated Weight: ${data.estimatedWeight} kg`,
      data.additionalInfo ? `Notes: ${data.additionalInfo}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(text)}`;
  };

  const buildEmailQuoteLink = (data) => {
    const subject = `Shipping Quote Request - ${data.shippingMethod} (${data.fullName})`;
    const body = [
      `Hello Sojworld International Logistics LTD,`,
      ``,
      `Full Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Pickup Location: ${data.pickupLocation}`,
      `Delivery Destination: ${data.deliveryDestination}`,
      `Cargo Type: ${data.cargoType}`,
      `Shipping Method: ${data.shippingMethod}`,
      `Estimated Weight: ${data.estimatedWeight} kg`,
      data.additionalInfo ? `Notes: ${data.additionalInfo}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <PageShell>
      <section className="rounded-[16px] bg-[#001A38] text-white p-6 sm:p-10 lg:p-12">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329]">
          <FileSpreadsheet className="w-4 h-4" />
          <span>Freight Quotation Desk</span>
        </div>
        <h1 className="mt-2 font-display-condensed text-4xl sm:text-5xl lg:text-[60px] uppercase text-white leading-[0.94]">
          GET A SHIPPING QUOTE
        </h1>
        <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
          Provide your cargo specifications and route below so our logistics team can prepare an
          accurate freight quotation for your shipment.
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 rounded-[16px] border border-[#09264A]/10 bg-white p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-semibold text-[#09264A]">
                  Full Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                />
                {errors.fullName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#09264A]">
                  Phone Number
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+234 800 000 0000"
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                />
                {errors.phone && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="quote-email" className="block text-sm font-semibold text-[#09264A]">
                Email Address
              </label>
              <input
                id="quote-email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="name@company.com"
                className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
              />
              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-pickup" className="block text-sm font-semibold text-[#09264A]">
                  Pickup Location
                </label>
                <input
                  id="quote-pickup"
                  type="text"
                  value={form.pickupLocation}
                  onChange={handleChange('pickupLocation')}
                  placeholder="City, Port, or Address"
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                />
                {errors.pickupLocation && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.pickupLocation}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-destination"
                  className="block text-sm font-semibold text-[#09264A]"
                >
                  Delivery Destination
                </label>
                <input
                  id="quote-destination"
                  type="text"
                  value={form.deliveryDestination}
                  onChange={handleChange('deliveryDestination')}
                  placeholder="City, Country, or Port"
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                />
                {errors.deliveryDestination && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.deliveryDestination}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="quote-cargo-type"
                  className="block text-sm font-semibold text-[#09264A]"
                >
                  Cargo Type
                </label>
                <select
                  id="quote-cargo-type"
                  value={form.cargoType}
                  onChange={handleChange('cargoType')}
                  className="mt-1.5 w-full h-11 px-3 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                >
                  <option value="">Select cargo type</option>
                  {CARGO_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.cargoType && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.cargoType}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-method"
                  className="block text-sm font-semibold text-[#09264A]"
                >
                  Shipping Method
                </label>
                <select
                  id="quote-method"
                  value={form.shippingMethod}
                  onChange={handleChange('shippingMethod')}
                  className="mt-1.5 w-full h-11 px-3 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                >
                  <option value="">Select method</option>
                  {SERVICES.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.shippingMethod && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.shippingMethod}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-weight"
                  className="block text-sm font-semibold text-[#09264A]"
                >
                  Est. Cargo Weight (kg)
                </label>
                <input
                  id="quote-weight"
                  type="number"
                  min="1"
                  step="any"
                  value={form.estimatedWeight}
                  onChange={handleChange('estimatedWeight')}
                  placeholder="e.g. 250"
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                />
                {errors.estimatedWeight && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.estimatedWeight}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="quote-notes" className="block text-sm font-semibold text-[#09264A]">
                Additional Information
              </label>
              <textarea
                id="quote-notes"
                rows={4}
                value={form.additionalInfo}
                onChange={handleChange('additionalInfo')}
                placeholder="Dimensions, container size (20ft/40ft), target pickup date, or special handling instructions..."
                className="mt-1.5 w-full p-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-bold text-sm uppercase tracking-wide px-8 py-4 rounded-[10px] transition-colors cursor-pointer"
            >
              <span>REQUEST QUOTE</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </form>

          {quoteSummary && (
            <div
              role="status"
              className="mt-6 rounded-[12px] bg-[#F4F7FA] border border-[#0879D1]/30 p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h2 className="font-semibold text-base text-[#09264A]">
                    Quotation Request Validated
                  </h2>
                  <p className="mt-1 text-sm text-[#09264A]/80 leading-relaxed">
                    Your cargo quotation details ({quoteSummary.shippingMethod} ·{' '}
                    {quoteSummary.pickupLocation} to {quoteSummary.deliveryDestination} ·{' '}
                    <span className="tabular-nums">{quoteSummary.estimatedWeight} kg</span>) are
                    ready. Because this web portal does not transmit server emails automatically,
                    submit your quote directly to our dispatch desk on WhatsApp or by phone.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppQuoteLink(quoteSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-[8px] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Submit Quote via WhatsApp</span>
                    </a>
                    <a
                      href={buildEmailQuoteLink(quoteSummary)}
                      className="inline-flex items-center gap-2 bg-[#0879D1] hover:bg-[#09264A] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-[8px] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send Quote via Email</span>
                    </a>
                    {COMPANY_INFO.phones.map((item) => (
                      <a
                        key={item.display}
                        href={item.href}
                        className="inline-flex items-center gap-2 bg-[#09264A] hover:bg-[#001A38] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-[8px] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#FFD329]" />
                        <span>Call {item.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Direct Dispatch Info */}
        <aside className="lg:col-span-4 rounded-[16px] bg-[#F4F7FA] border border-[#09264A]/10 p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl uppercase text-[#09264A] tracking-wide">
            Direct Quote Desk
          </h2>
          <p className="text-sm text-[#09264A]/75 leading-relaxed">
            Need immediate rate guidance for urgent air cargo, FCL containers, road haulage,
            warehousing, or general merchandise? Speak directly with {COMPANY_INFO.name}.
          </p>
          <div className="rounded-[12px] bg-white border border-[#09264A]/10 p-5 space-y-3 text-sm">
            <div>
              <span className="text-xs font-semibold uppercase text-[#0879D1]">Phone Numbers</span>
              <div className="mt-1 flex flex-col gap-1">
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
            <div>
              <span className="text-xs font-semibold uppercase text-[#0879D1]">Email</span>
              <a
                href={COMPANY_INFO.emailHref}
                className="mt-0.5 block font-semibold text-[#09264A] hover:text-[#0879D1] break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-[#0879D1]">Office</span>
              <p className="mt-0.5 text-[#09264A]/80 leading-relaxed">{COMPANY_INFO.address}</p>
            </div>
          </div>
          <a
            href={COMPANY_INFO.whatsappPrefilled}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-5 py-3.5 rounded-[10px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message on WhatsApp</span>
          </a>
        </aside>
      </section>
    </PageShell>
  );
}
