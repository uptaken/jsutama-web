import { PAGE_META } from "@/lib/site";
import { useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import SolutionPage from "@/components/jsu/SolutionPage";
import { SOLUTION_PAGES, faqFor } from "@/components/jsu/data";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import SEO from "@/components/SEO";

export default function SolutionDetail() {
  const { id } = useParams();
  const page = SOLUTION_PAGES[id];
  if (!page) return <NotFound />;
  return (
    <>
      <SEO
        {...PAGE_META[`/solutions/${id}`]}
        path={`/solutions/${id}`}
        jsonLd={[
          serviceLd({ name: page.title, description: `${page.tagline} ${page.headline}`, path: `/solutions/${id}` }),
          breadcrumbLd([["Home", "/"], ["Our Solutions", "/solutions"], [page.title, `/solutions/${id}`]]),
          faqLd(faqFor(page.title)),
        ]}
      />
      <SolutionPage key={id} id={id} />
    </>
  );
}
