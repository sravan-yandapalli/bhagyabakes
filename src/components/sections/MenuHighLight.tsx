"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// The Menu Data (now with exact image mapping)
const menuItems = [
  {
    id: 1,
    category: "Cakes",
    name: "Aata Jaggery Dry Fruits",
    image: "/cake0.jpg",
    desc: "Rich whole wheat cake loaded with premium roasted nuts and sweetened with raw jaggery.",
    price: "₹500 / half-kg",
    tag: "Best Seller",
  },
  {
    id: 2,
    category: "Cakes",
    name: "Jowar Chocolate Cake",
    image: "/cake1.jpg",
    desc: "A gluten-friendly, decadent chocolate experience made with sorghum flour.",
    price: "₹600 / half-kg",
  },
  {
    id: 3,
    category: "Cakes",
    name: "Ragi Chocolate Cake",
    image: "/cake2.jpg",
    desc: "Nutrient-dense finger millet blended with premium dark cocoa.",
    price: "₹550 / half-kg",
  },
  {
    id: 4,
    category: "Cookies",
    name: "Aata Jaggery Almond",
    image: "/cookie1.png",
    desc: "Melt-in-your-mouth texture with a satisfying, buttery almond crunch.",
    price: "₹250 / box",
    tag: "Eggless",
  },
  {
    id: 5,
    category: "Cookies",
    name: "Pumpkin Seed Crunch",
    image: "/cookie2.jpg",
    desc: "A crispy, fiber-rich everyday snack packed with roasted pumpkin seeds.",
    price: "₹200 / box",
  },
  {
    id: 6,
    category: "Cookies",
    name: "Raagi Dryfruits Butter",
    image: "/cookie3.jpg",
    desc: "Wholesome ragi cookies baked to perfection with generous dry fruit chunks.",
    price: "₹230 / box",
  },
  {
    id: 7,
    category: "Chocolates",
    name: "Dates & Pistachio",
    image: "/cookie4.jpg",
    desc: "Premium dark chocolate squares encasing sweet dates and salty pistachios.",
    price: "₹300 / box",
    tag: "Sugar-Free",
  },
  {
    id: 8,
    category: "Chocolates",
    name: "Strawberry Fusion",
    image: "/cookie5.png",
    desc: "An elegant, handcrafted chocolate treat with natural strawberry notes.",
    price: "₹350 / box",
  },
  {
    id: 9,
    category: "Chocolates",
    name: "Almond Choc Rock",
    image: "/cookie6.jpg",
    desc: "Irregular, artisanal clusters of roasted almonds coated in pure chocolate.",
    price: "₹320 / box",
  },
];

export default function MenuHighlight() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="menu" className="w-full py-24 px-6 bg-[var(--background)] relative">
      <div className="container mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[var(--primary)] font-bold tracking-wider uppercase text-sm mb-2 block">
            Baked Fresh For You
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--foreground)] mb-4">
            Our Artisanal Menu
          </h2>
          <p className="text-[var(--secondary-foreground)] text-lg max-w-2xl mx-auto">
            Explore our guilt-free selection. Everything is 100% natural, maida-free, and crafted upon order.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems.map((item) => {
            const isDimmed = hoveredItem !== null && hoveredItem !== item.id;

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative flex flex-col p-6 rounded-3xl bg-white border border-[var(--muted)] shadow-sm transition-all duration-500 cursor-pointer overflow-hidden ${
                  isDimmed ? "opacity-40 grayscale-[30%] scale-95" : "opacity-100 shadow-xl"
                }`}
              >
                {/* Tag */}
                {item.tag && (
                  <div className="absolute top-4 right-4 z-10 bg-[var(--primary)] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    {item.tag}
                  </div>
                )}

                {/* Category */}
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--secondary-foreground)] opacity-70 mb-2">
                  {item.category}
                </span>

                {/* Image */}
                <div className="w-full aspect-video relative mb-6">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover rounded-2xl"
                  />
                </div>

                {/* Info */}
                <div className="flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-sm mb-6 flex-grow">{item.desc}</p>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-lg font-extrabold">
                      {item.price}
                    </span>

                    <a
                      href={`https://wa.me/919100078878?text=Hi Rekha, I would like to order the ${item.name}!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={(e) => e.stopPropagation()}
                      className="bg-[var(--secondary)] hover:bg-[var(--primary)] hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition"
                    >
                      Add
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}