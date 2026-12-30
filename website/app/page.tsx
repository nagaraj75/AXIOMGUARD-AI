import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Comparison from "@/components/Comparison";
import FlowSection from "@/components/FlowSection";
import PipelineSection from "@/components/PipelineSection";
import DecisionSimulator from "@/components/DecisionSimulator";
import BadgesLease from "@/components/BadgesLease";
import ScreensSection from "@/components/ScreensSection";
import TrustSection from "@/components/TrustSection";
import CtaFooter from "@/components/CtaFooter";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Comparison />
        <FlowSection />
        <PipelineSection />
        <DecisionSimulator />
        <BadgesLease />
        <ScreensSection />
        <TrustSection />
        <CtaFooter />
      </main>
    </>
  );
}
