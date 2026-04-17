"use client";

import { motion, Variants } from "framer-motion";

export default function DeliveryInfo() {
  const steps = [
    { 
      num: "01", 
      title: "Message Us", 
      desc: "Browse our menu and send us your customized order via WhatsApp." 
    },
    { 
      num: "02", 
      title: "Freshly Baked", 
      desc: "We skip the preservatives and bake your items completely fresh upon receiving your order." 
    },
    { 
      num: "03", 
      title: "Home Delivery", 
      desc: "Enjoy our wholesome, healthy treats delivered right to your doorstep." 
    },
  ];

  // Strict TypeScript variants to prevent any easing string errors
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" as const } 
    }
  };

  return (
    <section className="w-full py-24 px-6 bg-[var(--primary)] text-[var(--primary-foreground)] relative overflow-hidden">
      {/* Decorative Background Blur Patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--foreground)] opacity-5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl relative z-10 text-center">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mb-16"
        >
          <span className="text-white/80 font-bold tracking-wider uppercase text-sm mb-2 block">
            Simple & Transparent
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            How to Place an Order
          </h2>
        </motion.div>

        {/* The 3-Step Process Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 relative"
        >
          {/* Connecting Line for Desktop Only (creates a timeline effect) */}
          <div className="hidden md:block absolute top-[2.5rem] left-[15%] right-[15%] h-0.5 bg-white/30 -z-10"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center group cursor-default"
            >
              {/* Number Circle */}
              <div className="w-20 h-20 rounded-full bg-white text-[var(--primary)] flex items-center justify-center text-3xl font-black mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                {step.num}
              </div>
              
              {/* Step Text */}
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/90 max-w-[260px] mx-auto text-base leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Location Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-20"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold bg-black/15 px-6 py-3 rounded-full backdrop-blur-sm border border-white/10">
            <span className="text-xl">📍</span> 
            Currently serving and delivering in Visakhapatnam, Andhra Pradesh
          </span>
        </motion.div>
      </div>
    </section>
  );
}