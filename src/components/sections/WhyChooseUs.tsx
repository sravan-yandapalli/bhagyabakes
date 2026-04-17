"use client";

import { motion, Variants } from "framer-motion";

export default function WhyChooseUs() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const features = [
    {
      icon: "🌾",
      title: "Wholesome Ingredients",
      desc: "We swap refined flour for nutrient-rich Aata, Jowar, and Ragi, ensuring every bite supports your health without compromising on taste.",
    },
    {
      icon: "🍯",
      title: "Naturally Sweetened",
      desc: "Say goodbye to refined sugar. Our treats get their perfect sweetness from 100% raw, unpolished jaggery.",
    },
    {
      icon: "👩‍🍳",
      title: "Freshly Baked",
      desc: "No preservatives, no sitting on shelves. We bake your order exactly when you need it for ultimate freshness.",
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-[var(--background)]">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--foreground)] mb-4">
            Baked with Love & Health
          </h2>
          <p className="text-[var(--secondary-foreground)] text-lg max-w-2xl mx-auto">
            We believe that eating well shouldn't mean giving up your favorite desserts.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-[var(--secondary)] border border-[var(--muted)] transition-all duration-300"
            >
              <div className="text-5xl mb-6 bg-white w-20 h-20 flex items-center justify-center rounded-full shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">{feature.title}</h3>
              <p className="text-[var(--secondary-foreground)] leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}