import { PAGE_META } from "@/lib/site";
import JsuLanding from "@/components/jsu/JsuLanding";
import SEO from "@/components/SEO";
import { organizationLd } from "@/lib/schema";

export default function Landing() {
  return (
    <>
      <SEO
        {...PAGE_META["/"]}
        path="/"
        jsonLd={organizationLd()}
      />
      <JsuLanding />
    </>
  );
}
