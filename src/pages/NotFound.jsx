import { Link, useLocation } from "react-router-dom";
import SEO from "@/components/SEO";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <>
      <SEO title="Page not found | Jakarta Soerja Utama" description="The page you requested could not be found." path={pathname} noindex />
      <main className="jsu-shell py-20">
        <h1>Page not found</h1>
        <p>The page you requested could not be found.</p>
        <Link to="/">Back to JSU Home</Link>
      </main>
    </>
  );
}
