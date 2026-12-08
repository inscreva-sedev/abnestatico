'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurMission from "@/components/OurMission";
import PresidentMessage from "@/components/PresidentMessage";
import CallToActionBanner from "@/components/CallToActionBanner";
import Services from "@/components/Services";
import HomeOpportunities from "@/components/HomeOpportunities";
import HomeSpecialists from "@/components/HomeSpecialists";
import ParticipantVoices from "@/components/ParticipantVoices";
import WomenCourseGallery from "@/components/WomenCourseGallery";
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
        <CallToActionBanner />
        <Services />
        <HomeOpportunities />
        <HomeSpecialists />
        <ParticipantVoices />
        <WomenCourseGallery />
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
