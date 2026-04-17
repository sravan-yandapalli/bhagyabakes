"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-[var(--background)] overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[var(--secondary)] rounded-full blur-[100px] opacity-70 z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[30vw] h-[30vw] bg-[var(--primary)] rounded-full blur-[120px] opacity-20 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12 py-12">
        
        {/* LEFT CONTENT */}
        <motion.div
          className="w-full lg:w-1/2 flex flex-col text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6 flex justify-center lg:justify-start">
            <span className="bg-[var(--secondary)] text-[var(--foreground)] px-4 py-1.5 rounded-full text-sm font-bold border border-[var(--primary)]/30 tracking-wide uppercase shadow-sm">
              ✨ 100% Natural & Freshly Baked
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[var(--foreground)] leading-[1.1] mb-6"
          >
            Indulge Without <br className="hidden lg:block" />
            <span className="text-[var(--primary)] relative">
              the Guilt.
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-[var(--accent)]/40"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[var(--secondary-foreground)] mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed opacity-90"
          >
            No Maida. No Refined Sugar. Just pure, wholesome goodness sweetened with raw jaggery and baked fresh for your family.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
            <Link
              href="/#menu"
              className="w-full sm:w-auto bg-[var(--primary)] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--accent)] hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--primary)]/30 transition-all duration-300 text-center"
            >
              Explore the Menu
            </Link>

            <a
              href="https://www.youtube.com/@bhagyathoughts8"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-[var(--foreground)] border-2 border-[var(--muted)] px-8 py-4 rounded-full font-bold text-lg hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all duration-300 group"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Us Bake
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-6 text-sm font-semibold text-[var(--secondary-foreground)]">
            <span className="flex items-center gap-2"><span className="text-xl">🌾</span> Millets & Whole Wheat</span>
            <span className="flex items-center gap-2"><span className="text-xl">🍯</span> Raw Jaggery</span>
            <span className="flex items-center gap-2"><span className="text-xl">🌿</span> Eggless Options</span>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="w-full lg:w-1/2 relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center"
        >
          {/* Main Image */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute z-10 w-[60%] h-[70%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <Image src="/cake1.jpg" alt="Cake 1" fill className="object-cover" />
          </motion.div>

          {/* Top Right */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute z-20 top-[5%] right-[5%] w-[45%] h-[40%] rounded-3xl overflow-hidden shadow-xl border-4 border-white rotate-6"
          >
            <Image src="/cake2.jpg" alt="Cake 2" fill className="object-cover" />
          </motion.div>

          {/* Bottom Left */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute z-20 bottom-[10%] left-[5%] w-[45%] h-[40%] rounded-3xl overflow-hidden shadow-xl border-4 border-white -rotate-6"
          >
            <Image src="/cake0.jpg" alt="Cake 3" fill className="object-cover" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}