import { CtaSection } from "@/features/landing/components/cta-section";
import { FaqSection } from "@/features/landing/components/faq-section";
import { FeaturesSection } from "@/features/landing/components/features-section";
import { HeroSection } from "@/features/landing/components/hero-section";
import { PagesSection } from "@/features/landing/components/pages-section";
import { PreviewSection } from "@/features/landing/components/preview-section";
import { StackSection } from "@/features/landing/components/stack-section";
import { WorkflowSection } from "@/features/landing/components/workflow-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SavlyOS | Sublimation Business Workspace",
  description:
    "A web-first workspace designed to help sublimation businesses organize day-to-day operations.",
};

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <PreviewSection />
      <StackSection />
      <FeaturesSection />
      <PagesSection />
      <WorkflowSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
