import { motion } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';

export default function PageShell({ children, showSubpageNav = true }) {
  return (
    <div className="min-h-screen bg-[#001A38] px-2.5 py-2.5 sm:px-5 sm:py-5 lg:px-7 lg:py-6">
      <div className="max-w-[1450px] mx-auto bg-white rounded-[18px] p-3 sm:p-5 lg:p-6 shadow-2xl shadow-black/30">
        {showSubpageNav && (
          <div className="mb-6 sm:mb-8">
            <Navbar variant="subpage" />
          </div>
        )}

        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.main>

        <Footer />
      </div>
      <WhatsAppFloat />
    </div>
  );
}
