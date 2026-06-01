import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedClubs from "@/components/home/FeaturedClubs";
import BeginnerSection from "@/components/home/BeginnerSection";
import ForClubs from "@/components/home/ForClubs";
import StatsSection from "@/components/home/StatsSection";
import AcceptingMembersSection from "@/components/home/AcceptingMembersSection";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedClubs />
      <AcceptingMembersSection />
      <BeginnerSection />
      <ForClubs />
      <StatsSection />
    </>
  );
}
