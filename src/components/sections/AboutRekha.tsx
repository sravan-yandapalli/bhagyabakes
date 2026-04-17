"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

export default function AboutRekha() {
  const imageVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        delay: 0.2,
      },
    },
  };

  return (
    <section
      id="about"
      className="w-full py-24 px-6 bg-[var(--background)] overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* LEFT: IMAGE */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative blur */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--primary)]/20 rounded-full blur-2xl -z-10"></div>

            {/* Image Container */}
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-xl border-8 border-white group">
              <Image
                src="/rekhaa.jpg" // 👉 replace with /rekha.jpg later if available
                alt="Rekha at her bakery stall"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const,
              }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-[var(--muted)] flex items-center gap-4 z-10"
            >
              <div className="w-12 h-12 bg-[var(--primary)] text-white rounded-full flex items-center justify-center text-xl shadow-inner">
                ✨
              </div>
              <div>
                <p className="text-[var(--foreground)] font-bold text-sm">
                  100% Homemade
                </p>
                <p className="text-[var(--secondary-foreground)] text-xs">
                  Baked with Love
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: TEXT */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-[var(--primary)] font-bold tracking-wider uppercase text-sm mb-3 block">
              The Baker Behind The Brand
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--foreground)] mb-8 leading-tight">
              Hi, I'm Rekha!
            </h2>

            <div className="space-y-6 text-[var(--secondary-foreground)] text-lg leading-relaxed">
              <p>
                Welcome to Bhagya's Healthy Bakes. What started as a passion for
                feeding my family nutritious, chemical-free treats has grown into
                a mission to bring healthy baking to everyone.
              </p>

              <p>
                When I set up my first stall, the response was truly overwhelming.
                Seeing every customer who tasted a sample of our pumpkin and ragi
                cookies take a box home was magical. That love and repeat support
                drives me to fire up the oven every single day.
              </p>

              {/* Quote */}
              <div className="relative mt-8 p-6 bg-[var(--secondary)] rounded-2xl border border-[var(--muted)]/50">
                <span className="absolute -top-4 -left-2 text-6xl text-[var(--primary)] opacity-20 font-serif">
                  "
                </span>
                <p className="font-medium text-[var(--foreground)] italic relative z-10">
                  From my kitchen to your home, every cake, cookie, and chocolate
                  is crafted with love, care, and the finest natural ingredients.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}