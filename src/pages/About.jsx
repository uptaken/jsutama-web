import { PAGE_META } from "@/lib/site";
import { AboutIntro, ApproachSection, ChallengeSection, DnaSection, PhilosophySection } from "@/components/jsu/sections";
import { CompanyProfile, EcosystemSection, IndustriesSection, PartnershipModel, StandardsSection, VisitSection } from "@/components/jsu/extras";
import SEO from "@/components/SEO";
import { breadcrumbLd, organizationLd } from "@/lib/schema";

export default function About() {
  return (
    <>
      <SEO
        {...PAGE_META["/about"]}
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
