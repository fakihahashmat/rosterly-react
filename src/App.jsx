import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TrustStrip from "./components/TrustStrip.jsx";
import Roster from "./components/Roster.jsx";
import Process from "./components/Process.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import Pricing from "./components/Pricing.jsx";
import FAQ from "./components/FAQ.jsx";
import LeadForm from "./components/LeadForm.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustStrip />
      <Roster />
      <Process />
      <CaseStudy />
      <Pricing />
      <FAQ />
      <LeadForm />
      <Footer />
    </>
  );
}
