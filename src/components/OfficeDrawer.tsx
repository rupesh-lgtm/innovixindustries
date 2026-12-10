import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface OfficeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfficeDrawer: React.FC<OfficeDrawerProps> = ({ isOpen, onClose }) => {
  const { contact } = useCMS();
  const social = contact.social || { facebook: '', x: '', linkedin: '', instagram: '' };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Right Sliding Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 h-full w-[85%] sm:w-[380px] md:w-[420px] bg-[#dbe2ea]/95 dark:bg-[#091724]/98 backdrop-blur-xl z-50 shadow-2xl flex flex-col justify-between border-l border-slate-300/60 dark:border-slate-800 overflow-y-auto transition-colors duration-300"
          >
            <div>
              {/* Header with Title and Close Button */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-300/70 dark:border-slate-800">
                <h3 className="text-xl font-bold text-[#b65862] dark:text-rose-400 tracking-tight">
                  Our Office
                </h3>
                <motion.button
                  whileHover={{ scale: 1.15, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-1.5 rounded-xl text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close office panel"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </motion.button>
              </div>

              {/* Drawer Content */}
              <div className="px-6 py-8 space-y-8">
                {/* Head Office Section */}
                <div>
                  <h4 className="text-base font-bold text-[#b65862] dark:text-rose-400 mb-2.5">
                    Head Office
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed font-normal">
                    Corporate Office : {contact.officeAddress}
                  </p>
                </div>

                {/* Contact Section */}
                <div>
                  <h4 className="text-base font-bold text-[#b65862] dark:text-rose-400 mb-3">
                    Contact
                  </h4>
                  <div className="space-y-2.5 text-sm text-gray-800 dark:text-gray-200">
                    <a
                      href={`tel:${contact.directPhone}`}
                      className="flex items-center gap-2.5 hover:text-[#b65862] dark:hover:text-rose-400 transition-colors group"
                    >
                      <Phone className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-[#b65862] dark:group-hover:text-rose-400" />
                      <span>{contact.directPhone}</span>
                    </a>
                    <a
                      href={`mailto:${contact.publicEmail}`}
                      className="flex items-center gap-2.5 hover:text-[#b65862] dark:hover:text-rose-400 transition-colors group"
                    >
                      <Mail className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-[#b65862] dark:group-hover:text-rose-400" />
                      <span>{contact.publicEmail}</span>
                    </a>
                  </div>
                </div>

                {/* Office Hours */}
                <div>
                  <h4 className="text-base font-bold text-[#b65862] dark:text-rose-400 mb-2.5">
                    Trading Hours
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed font-normal">
                    {contact.tradingHours}
                  </p>
                </div>

                {/* Circular Social Icons */}
                <div className="pt-2">
                  <div className="flex items-center gap-3">
                    {/* Facebook */}
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#bd606a] hover:bg-[#a94f58] text-white flex items-center justify-center shadow-md transition-colors font-bold text-base btn-3d"
                    >
                      f
                    </motion.a>

                    {/* Twitter / X */}
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#bd606a] hover:bg-[#a94f58] text-white flex items-center justify-center shadow-md transition-colors font-bold text-sm btn-3d"
                    >
                      𝕏
                    </motion.a>

                    {/* LinkedIn */}
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#bd606a] hover:bg-[#a94f58] text-white flex items-center justify-center shadow-md transition-colors font-bold text-sm btn-3d"
                    >
                      in
                    </motion.a>

                    {/* Instagram */}
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#bd606a] hover:bg-[#a94f58] text-white flex items-center justify-center shadow-md transition-colors btn-3d"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Subtle Note */}
            <div className="p-6 border-t border-slate-300/50 dark:border-slate-800 text-xs text-gray-500 dark:text-gray-400 text-center">
              {contact.companyLegalName} • All Rights Reserved
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
