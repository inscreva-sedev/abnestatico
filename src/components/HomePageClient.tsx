'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurMission from "@/components/OurMission";
import PresidentMessage from "@/components/PresidentMessage";
import InstitutionalVideo from "@/components/InstitutionalVideo";
import ForIndividuals from "@/components/ForIndividuals";
import Services from "@/components/Services";
import HomeOpportunities from "@/components/HomeOpportunities";
import StartupsSection from "@/components/StartupsSection";
import EventsSection from "@/components/EventsSection";
import MediaGallery from "@/components/MediaGallery";
import HomeSpecialists from "@/components/HomeSpecialists";
import Articles from "@/components/Articles";
import ResearchSection from "@/components/ResearchSection";
import HomeTeam from "@/components/HomeTeam";
import NewMarkets from "@/components/NewMarkets";
import Representations from "@/components/Representations";
import Partners from "@/components/Partners";
import Stats from "@/components/Stats";
import ParticipantVoices from "@/components/ParticipantVoices";
import WomenCourseGallery from "@/components/WomenCourseGallery";
import FaqSection from "@/components/FaqSection";
import SocialBand from "@/components/SocialBand";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";
import DraftPreviewBanner from "@/components/DraftPreviewBanner";
import VisitTracker from "@/components/VisitTracker";
import NewYearCountdownToast from "@/components/NewYearCountdownToast";
import Footer from "@/components/Footer";
import styles from "@/app/page.module.css";

export default function HomePageClient() {
  return (
    <>
      <main className={styles.main}>
        <Navbar />
        <Hero />
        <OurMission />
        <PresidentMessage />
        <InstitutionalVideo />
        <ForIndividuals />
        <Services />
        <HomeOpportunities />
        <StartupsSection />
        <EventsSection />
        <MediaGallery />
        <HomeSpecialists />
        <Articles />
        <ResearchSection />
        <HomeTeam />
        <NewMarkets />
        <Representations />
        <Partners />
        <Stats />
        <ParticipantVoices />
        <WomenCourseGallery />
        <FaqSection />
        <SocialBand />
        <ContactSection />
        <Footer />
      </main>

      <FloatingWhatsApp />
      <ScrollToTop />
      <DraftPreviewBanner />
      <NewYearCountdownToast />
      <VisitTracker />
    </>
  );
}
