import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <>
      <SEO title="Page not found | Jakarta Soerja Utama" description="The page you requested could not be found. Return to JSU Home or view our solutions." path={pathname} noindex />
      <link rel="stylesheet" href="/brand/not-found.css" precedence="default" />
      <section className="jsu-not-found" aria-labelledby="jsu-error-title">
        <div className="jsu-not-found-inner">
          <div className="jsu-error-copy">
            <p className="jsu-error-label">ERROR 404</p>
            <h1 id="jsu-error-title">Page not found.</h1>
            <p className="jsu-error-description">The link may have changed, or the page may no longer be available. Return to our homepage or find the right solution for your business.</p>
            <div className="jsu-error-actions">
              <Link className="jsu-error-button" to="/">Back to Home<ArrowRight aria-hidden="true" /></Link>
              <Link className="jsu-error-button jsu-error-button-secondary" to="/solutions">View Solutions<ArrowRight aria-hidden="true" /></Link>
            </div>
          </div>
          <img className="jsu-error-visual" src="/brand/not-found.svg" width="600" height="380" alt="" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
