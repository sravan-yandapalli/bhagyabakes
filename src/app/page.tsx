// app/page.tsx
import HeroSection from "@/components/sections/HeroSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import MenuHighlight from "@/components/sections/MenuHighLight";
import AboutRekha from "@/components/sections/AboutRekha";
import DeliveryInfo from "@/components/sections/DeliveryInfo";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Page() {
  return (
    <div className="flex flex-col w-full overflow-x-clip relative">
      {/* 1. The Welcome Banner */}
      <HeroSection />
      
      {/* 2. The 3 Pillars (Natural, No Maida, No Sugar) */}
      <WhyChooseUs />
      
      {/* 3. The Interactive Cards for Cakes & Cookies */}
      <MenuHighlight />
      
      {/* 4. The Story Behind the Baker */}
      <AboutRekha />
      
      {/* 5. How to order & Delivery rules */}
      <DeliveryInfo />
      
      {/* A floating button that follows them down the page for instant ordering */}
      <FloatingWhatsApp />
    </div>
  );
}
