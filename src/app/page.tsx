"use client";

import { useState } from "react";
import Header, { InfoStrip } from "@/components/Header";
import Hero from "@/components/Hero";
import Concerns, { Marquee } from "@/components/Concerns";
import Services from "@/components/Services";
import PriceList from "@/components/PriceList";
import About, { Gallery } from "@/components/About";
import { Faq, FinalCta, Process, Reviews, Training } from "@/components/Sections";
import Booking from "@/components/Booking";
import Contacts, { Footer, MobileBar } from "@/components/Contacts";
import { StoreProvider } from "@/lib/store";

// Black page; every section is a card separated by the same gutter.
const stack = "flex flex-col gap-[var(--gutter)]";

export default function Home() {
  const [category, setCategory] = useState("all");

  return (
    <StoreProvider>
      <Header />
      <div className={`${stack} p-[var(--gutter)]`}>
        <InfoStrip />
        <main className={stack}>
          <Hero />
          <Marquee />
          <Concerns />
          <Services onPickCategory={setCategory} />
          <PriceList category={category} setCategory={setCategory} />
          <About />
          <Gallery />
          <Process />
          <Reviews />
          <Training />
          <Booking />
          <Faq />
          <Contacts />
          <FinalCta />
        </main>
        <Footer />
      </div>
      <MobileBar />
    </StoreProvider>
  );
}
