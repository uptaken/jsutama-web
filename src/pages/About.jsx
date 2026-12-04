import { AboutIntro, ApproachSection, ChallengeSection, DnaSection, PhilosophySection } from "@/components/jsu/sections";
import { CompanyProfile, EcosystemSection, IndustriesSection, PartnershipModel, StandardsSection, VisitSection } from "@/components/jsu/extras";
import SEO from "@/components/SEO";
import { breadcrumbLd, organizationLd } from "@/lib/schema";

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Jakarta Soerja Utama"
        description="PT Jakarta Soerja Utama (JSU) is a system integrator for IoT, fleet intelligence, AI & automation and smart devices. Meet the team, our DNA and our approach."
        path="/about"
        jsonLd={[organizationLd(), breadcrumbLd([["Home", "/"], ["About Us", "/about"]])]}
      />
      <AboutIntro />
      <PhilosophySection />
      <DnaSection />
      <CompanyProfile />
      <StandardsSection />
      <ChallengeSection />
      <PartnershipModel />
      <IndustriesSection />
      <EcosystemSection />
      <ApproachSection />
      <VisitSection />
    </>
  );
}
