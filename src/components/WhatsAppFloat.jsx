import { COMPANY_INFO } from '../data/logisticsData';

export default function WhatsAppFloat() {
  return (
    <a
      href={COMPANY_INFO.whatsappPrefilled}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sojworld International Logistics LTD on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg shadow-black/25 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD329]"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.349.614 4.64 1.78 6.663L2.667 29.333l6.83-1.744a13.28 13.28 0 0 0 6.507 1.694h.005c7.362 0 13.324-5.973 13.324-13.333 0-3.562-1.387-6.912-3.904-9.43a13.24 13.24 0 0 0-9.425-3.853Zm7.742 18.894c-.325.913-1.894 1.744-2.613 1.855-.669.101-1.515.144-2.444-.152-.563-.179-1.287-.417-2.208-.816-3.884-1.678-6.421-5.6-6.615-5.859-.194-.259-1.578-2.101-1.578-4.008 0-1.908.996-2.845 1.351-3.234.354-.388.773-.485 1.03-.485.258 0 .516.003.742.013.238.011.557-.091.871.664.325.777 1.1 2.684 1.196 2.878.097.194.162.42.032.679-.129.259-.194.42-.387.647-.194.227-.407.506-.581.679-.194.194-.396.404-.17.792.226.388 1.005 1.658 2.159 2.686 1.484 1.323 2.735 1.734 3.122 1.928.387.194.614.162.839-.097.226-.259.968-1.131 1.226-1.52.258-.388.516-.324.871-.194.355.129 2.259 1.066 2.646 1.26.387.194.645.291.742.453.097.162.097.939-.228 1.852Z" />
      </svg>
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
