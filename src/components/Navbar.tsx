"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, easeInOut } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scrolling to add a sleek shadow to the glass navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Framer Motion Animation Variants
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: "spring" as const, stiffness: 100, damping: 20 } 
    }
  };

  const linkHoverVariants = {
    hover: { scale: 1.05, color: "var(--primary)" },
    tap: { scale: 0.95 }
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: "auto", 
      transition: { duration: 0.3, ease: easeInOut } 
    },
    exit: { 
      opacity: 0, 
      height: 0, 
      transition: { duration: 0.2, ease: easeInOut } 
    }
  };

  // The navigation links (easy to update here)
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/#menu" },
    { name: "Our Story", href: "/#about" },
  ];

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-[var(--background)]/85 backdrop-blur-md shadow-sm border-b border-[var(--muted)] py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo - Animated */}
        <Link href="/" onClick={() => setIsOpen(false)}>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col"
          >
            <span className="text-2xl font-extrabold text-[var(--foreground)] tracking-tight">
              Bhagya's <span className="text-[var(--primary)]">Bakes</span>
            </span>
            <span className="text-xs font-medium tracking-widest text-[var(--secondary-foreground)] uppercase">
              100% Natural
            </span>
          </motion.div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <motion.span
                variants={linkHoverVariants}
                whileHover="hover"
                whileTap="tap"
                className="text-sm font-semibold text-[var(--foreground)] transition-colors cursor-pointer relative group"
              >
                {link.name}
                {/* Animated Underline Effect */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--primary)] transition-all duration-300 group-hover:w-full"></span>
              </motion.span>
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <motion.a
          whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(240, 168, 168, 0.3)" }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/919100078878"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:bg-[var(--accent)] transition-colors"
        >
          Order Now
        </motion.a>

        {/* Mobile Hamburger Menu Button */}
        <button 
          className="md:hidden text-[var(--foreground)] p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <motion.svg 
            animate={isOpen ? "open" : "closed"}
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </motion.svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenuVariants}
            className="md:hidden absolute top-full left-0 w-full bg-[var(--background)] border-b border-[var(--muted)] shadow-lg overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
                  <span className="block text-lg font-semibold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors">
                    {link.name}
                  </span>
                </Link>
              ))}
              <a
                href="https://wa.me/919100078878"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-[var(--primary)] text-white px-6 py-3 rounded-xl font-bold shadow-sm mt-2"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}