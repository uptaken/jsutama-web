import { PAGE_META } from "@/lib/site";
import { SolutionsSection } from "@/components/jsu/sections";
import { CompareSection, EngageSection, IndustryMatrix, StackSection } from "@/components/jsu/extras";
import SEO from "@/components/SEO";
import { breadcrumbLd } from "@/lib/schema";

export default function Solutions() {
  return (
    <>
      <SEO
        {...PAGE_META["/solutions"]}
        path="/solutions"
        jsonLd={breadcrumbLd([["Home", "/"], ["Our Solutions", "/solutions"]])}
      />
      <SolutionsSection />
      <StackSection />
      <CompareSection />
      <IndustryMatrix />
      <EngageSection />
    </>
  );
}
