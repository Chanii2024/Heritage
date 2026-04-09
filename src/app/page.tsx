"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import EstateCollection from "@/components/EstateCollection";
import InquiryPortal from "@/components/InquiryPortal";
import EditorialFooter from "@/components/EditorialFooter";

export default function Home() {
  return (
    <main className="relative bg-bone selection:bg-antique-teal/10 selection:text-antique-teal overflow-x-clip">
      <Navbar />

      <Hero />
      
      <About />
      
      <Services />

      <EstateCollection />
      
      <InquiryPortal />

      <EditorialFooter />
    </main>
  );
}
