import { ReactNode } from "react";
import { Link } from "react-router-dom";
import SeoPageLayout, { FaqItem } from "@/components/SeoPageLayout";
import { buildWhatsAppUrl, SEO_CONFIG } from "@/config/seo";
import { trackEvent } from "@/lib/tracking";

export type SeoAreaPageProps = {
  area: string;
  slug: string;
  webDesignHref: string;
  blogHref: string;
  blogLabel: string;
  title: string;
  description: string;
  h1: string;
  introText: string;
  sections: { h2: string; body: ReactNode }[];
  faqs: FaqItem[];
};

const SeoAreaPage = ({
  area,
  slug,
  webDesignHref,
  blogHref,
  blogLabel,
  title,
  description,
  h1,
  introText,
  sections,
  faqs,
}: SeoAreaPageProps) => {
  const url = `${SEO_CONFIG.siteUrl}/${slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `Local SEO Services in ${area}`,
    provider: {
      "@type": "ProfessionalService",
      "@id": "https://smartpixel.in/#organization",
      name: SEO_CONFIG.brandName,
      telephone: SEO_CONFIG.phoneRaw,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${area}, Chennai`,
    },
    url,
    description,
  };

  return (
    <SeoPageLayout
      title={title}
      description={description}
      canonical={url}
      h1={h1}
      breadcrumbs={[
        { name: "Home", url: "https://smartpixel.in/" },
        { name: "SEO Services Chennai", url: "https://smartpixel.in/seo-services-chennai" },
        { name: "Local SEO Chennai", url: "https://smartpixel.in/local-seo-services-chennai" },
        { name: h1, url },
      ]}
      schema={[serviceSchema]}
      ctaText={`Request a Free SEO Audit for ${area} →`}
      intro={
        <div className="space-y-4">
          <p>{introText}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/contact"
              onClick={() =>
                trackEvent("audit_request", {
                  page: `/${slug}`,
                  service: `SEO Services ${area}`,
                })
              }
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Request a Free SEO Audit
            </Link>
            <a
              href={buildWhatsAppUrl(`SEO Services`, area)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  page: `/${slug}`,
                  service: `SEO Services ${area}`,
                })
              }
              className="inline-flex items-center px-5 py-2.5 rounded-lg border border-border text-foreground font-semibold text-sm hover:border-accent hover:text-accent transition-colors"
            >
              WhatsApp Our SEO Team
            </a>
          </div>
        </div>
      }
      sections={sections}
      faqs={faqs}
      internalLinks={[
        { label: "SEO Agency in Chennai", href: "/seo-services-chennai" },
        { label: "Local SEO Services Chennai", href: "/local-seo-services-chennai" },
        { label: `Web Design in ${area}`, href: webDesignHref },
        { label: blogLabel, href: blogHref },
        { label: "Request a Free SEO Audit", href: "/contact" },
      ]}
    />
  );
};

export default SeoAreaPage;
