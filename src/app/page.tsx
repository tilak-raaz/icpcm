import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ThematicArea from "@/components/ThematicArea";
import SponsorshipDetails from "@/components/SponsorshipDetails";
import SponsorsSection from "@/components/SponsorsSection";
import AnnouncementStrip from "@/components/AnnouncementStrip";
import DatesAndFees from "@/components/DatesAndFees";
import TeamSection from "@/components/TeamSection";
import AboutVenue from "@/components/AboutVenue";
import PreviousSpeakers from "@/components/PreviousSpeakers";
import InvitedSpeakers from "@/components/InvitedSpeakers";
import PublicationsSection from "@/components/PublicationsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <AnnouncementStrip />
        <AboutSection />
        <ThematicArea />
        <InvitedSpeakers />
        {/* <PreviousSpeakers /> */}
        <SponsorshipDetails />
        <SponsorsSection />
        <AnnouncementStrip />
        <DatesAndFees />
        <TeamSection />
        <PublicationsSection />
        <AboutVenue />
      </main>
      <Footer />
    </>
  );
}
