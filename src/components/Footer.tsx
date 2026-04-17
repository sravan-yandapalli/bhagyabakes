"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  // Animation for the entire footer container
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2, // Staggers the appearance of the columns
      },
    },
  };

  // Animation for individual elements inside the footer
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer className="bg-[var(--secondary)] border-t border-[var(--muted)] pt-16 pb-8 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} // Triggers when 20% of footer is visible
        className="container mx-auto px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Brand & Bio */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <Link href="/" className="flex flex-col inline-block">
              <span className="text-2xl font-extrabold text-[var(--foreground)] tracking-tight">
                Bhagya's <span className="text-[var(--primary)]">Bakes</span>
              </span>
            </Link>
            <p className="text-[var(--secondary-foreground)] text-sm leading-relaxed max-w-sm">
              Crafting guilt-free, 100% natural cakes and cookies. Sweetened with raw jaggery and baked fresh with wholesome millets and whole wheat.
            </p>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-[var(--foreground)]">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/#menu" className="text-[var(--secondary-foreground)] hover:text-[var(--primary)] transition-colors text-sm w-max">
                Our Menu
              </Link>
              <Link href="/#about" className="text-[var(--secondary-foreground)] hover:text-[var(--primary)] transition-colors text-sm w-max">
                The Baker's Story
              </Link>
              <a 
                href="https://wa.me/919100078878" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[var(--secondary-foreground)] hover:text-[var(--primary)] transition-colors text-sm w-max"
              >
                Order on WhatsApp
              </a>
            </nav>
          </motion.div>

          {/* Column 3: Contact & Socials */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-[var(--foreground)]">Connect With Us</h3>
            <div className="flex flex-col gap-2 text-sm text-[var(--secondary-foreground)]">
              <p>📍 Visakhapatnam, Andhra Pradesh</p>
              <p>📞 +91 9100078878</p>
            </div>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              {/* Instagram Icon */}
              <a 
                href="https://www.instagram.com/bhagya_kitchens" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--foreground)] hover:bg-[var(--primary)] hover:text-white transition-all shadow-sm"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              
              {/* YouTube Icon */}
              <a 
                href="https://www.youtube.com/@bhagyathoughts8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--foreground)] hover:bg-[#FF0000] hover:text-white transition-all shadow-sm"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Area */}
        <motion.div 
          variants={itemVariants}
          className="pt-8 border-t border-[var(--muted)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--secondary-foreground)] opacity-80"
        >
          <p>© {new Date().getFullYear()} Bhagya's Healthy Bakes. All rights reserved.</p>
          <p>Baked with ❤️ in Vizag</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}