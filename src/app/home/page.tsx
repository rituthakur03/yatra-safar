"use client";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Card from "@/components/card";
import HeroSection from "@/components/heroSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <About />
      <Card />
      <Footer />
    </>
  );
}
