'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurMission from "@/components/OurMission";
import PresidentMessage from "@/components/PresidentMessage";
import HomePrograms from "@/components/HomePrograms";
import CallToActionBanner from "@/components/CallToActionBanner";
import Services from "@/components/Services";
import HomeOpportunities from "@/components/HomeOpportunities";
import HomeEvents from "@/components/HomeEvents";
import Courses from "@/components/Courses";
import HomeSpecialists from "@/components/HomeSpecialists";
import Articles from "@/components/Articles";
import HomeTeam from "@/components/HomeTeam";
import Representations from "@/components/Representations";
import Partners from "@/components/Partners";
import Stats from "@/components/Stats";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <Navbar />
        <Hero />
        <OurMission />
        <PresidentMessage />
        <HomePrograms />
        <CallToActionBanner />
        <Services />
        <HomeOpportunities />
        <HomeEvents />
        <Courses />
        <HomeSpecialists />
        <Articles />
        <HomeTeam />
        <Representations />
        <Partners />
        <Stats />
        <ContactSection />
        <Footer />
      </main>

      <FloatingWhatsApp />
      <ScrollToTop />
    </>
  );
}
