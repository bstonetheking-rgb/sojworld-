import { useState } from 'react';
import { Phone, MapPin, Mail, MessageCircle, AlertCircle, CheckCircle2, Send } from 'lucide-react';
import PageShell from '../components/PageShell';
import { COMPANY_INFO, SERVICES } from '../data/logisticsData';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedSummary, setValidatedSummary] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a logistics service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters describing your enquiry.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedSummary(null);
      return;
    }

    setErrors({});
    setValidatedSummary({ ...form });
  };

  const buildWhatsAppLink = (data) => {
    const text = [
      `Hello Sojworld International Logistics LTD,`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Enquiry: ${data.message}`,
    ].join('\n');
    return `${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(text)}`;
  };

  const buildEmailLink = (data) => {
    const subject = `Logistics Enquiry - ${data.service} (${data.name})`;
    const body = [
      `Hello Sojworld International Logistics LTD,`,
      ``,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Message: ${data.message}`,
    ].join('\n');
    return `${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <PageShell>
      {/* Header */}
      <section className="rounded-[16px] bg-[#001A38] text-white p-6 sm:p-10 lg:p-12">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FFD329]">
          Direct Dispatch &amp; Enquiries
        </p>
        <h1 className="mt-2 font-display-condensed text-4xl sm:text-5xl lg:text-[60px] uppercase text-white leading-[0.94]">
          LET&apos;S MOVE YOUR CARGO
        </h1>
        <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
          Reach {COMPANY_INFO.name} directly for cargo scheduling, freight forwarding,
          warehousing, general merchandise, and shipment enquiries.
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Contact Info Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[16px] bg-[#F4F7FA] border border-[#09264A]/10 p-6 sm:p-7">
            <h2 className="font-display text-2xl uppercase text-[#09264A] tracking-wide">
              {COMPANY_INFO.name}
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-[#0879D1]/10 text-[#0879D1] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0879D1]">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm text-[#09264A]/85 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-[#0879D1]/10 text-[#0879D1] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0879D1]">
                    Phone Numbers
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {COMPANY_INFO.phones.map((item) => (
                      <a
                        key={item.display}
                        href={item.href}
                        className="inline-block text-base font-semibold text-[#09264A] hover:text-[#0879D1] tabular-nums"
                      >
                        {item.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-[#0879D1]/10 text-[#0879D1] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0879D1]">
                    Email Address
                  </p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-1 inline-block text-sm sm:text-base font-semibold text-[#09264A] hover:text-[#0879D1] break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-[#09264A]/10">
              <a
                href={COMPANY_INFO.whatsappPrefilled}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-5 py-3.5 rounded-[10px] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp ({COMPANY_INFO.phone})</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Validated Enquiry Form */}
        <div className="lg:col-span-7 rounded-[16px] border border-[#09264A]/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#09264A] tracking-wide">
            Send an Enquiry
          </h2>
          <p className="mt-1.5 text-sm text-[#09264A]/70">
            Complete the form below to validate your enquiry details and connect directly with our
            logistics team.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#09264A]">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your full name"
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#09264A]">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-[#09264A]">
                  Email Address
                </label>
                <input
                  id="contact-email"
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

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-sm font-semibold text-[#09264A]"
                >
                  Service Required
                </label>
                <select
                  id="contact-service"
                  value={form.service}
                  onChange={handleChange('service')}
                  className="mt-1.5 w-full h-11 px-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
                >
                  <option value="">Select a logistics service</option>
                  {SERVICES.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#09264A]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Tell us about your cargo, route, or enquiry..."
                className="mt-1.5 w-full p-4 rounded-[8px] bg-[#F4F7FA] border border-[#09264A]/15 text-sm text-[#09264A] focus:outline-none focus:ring-2 focus:ring-[#0879D1]"
              />
              {errors.message && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-sm px-7 py-3.5 rounded-[10px] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Validate &amp; Prepare Enquiry</span>
            </button>
          </form>

          {validatedSummary && (
            <div
              role="status"
              className="mt-6 rounded-[12px] bg-[#F4F7FA] border border-[#0879D1]/30 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0879D1] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm text-[#09264A]">
                    Enquiry Details Validated
                  </h3>
                  <p className="mt-1 text-sm text-[#09264A]/80 leading-relaxed">
                    Automated email delivery is not configured on this static web portal. Send your
                    prepared enquiry directly to our WhatsApp dispatch desk or call us now for an
                    immediate response.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppLink(validatedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Enquiry via WhatsApp</span>
                    </a>
                    <a
                      href={buildEmailLink(validatedSummary)}
                      className="inline-flex items-center gap-2 bg-[#0879D1] hover:bg-[#09264A] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                    {COMPANY_INFO.phones.map((item) => (
                      <a
                        key={item.display}
                        href={item.href}
                        className="inline-flex items-center gap-2 bg-[#09264A] hover:bg-[#001A38] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-[8px] transition-colors tabular-nums"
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
      </section>
    </PageShell>
  );
}
