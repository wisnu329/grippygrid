import React, { useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import WhyGrippyGrid from "@/components/WhyGrippyGrid";
import BrandDNA from "@/components/BrandDNA";
import Community from "@/components/Community";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="App">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <Hero />
      <Products />
      <WhyGrippyGrid />
      <BrandDNA />
      <Community />
      <CTASection />
      <Footer />
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
