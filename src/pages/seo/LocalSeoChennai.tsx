import { Link } from "react-router-dom";
import SeoPageLayout, { FaqItem } from "@/components/SeoPageLayout";
import { buildWhatsAppUrl, getMonthlySeoCtaLabel, SEO_CONFIG } from "@/config/seo";
import { trackEvent } from "@/lib/tracking";

const URL = `${SEO_CONFIG.siteUrl}/local-seo-services-chennai`;
const TITLE = "Local SEO Services Chennai | Google Maps SEO | Smart Pixel";
const DESCRIPTION =
  "Local SEO services in Chennai for Google Maps & local search. GBP setup, citations, reviews & area pages to drive calls. Request a free audit.";
const H1 = "Local SEO Services in Chennai for Google Maps & Local Search Visibility";

const faqs: FaqItem[] = [
  {
    q: "How much do local SEO services in Chennai cost?",
    a: `Local SEO pricing depends on how many locations you operate, the state of your website and Google Business Profile, and how competitive your category is. ${
      SEO_CONFIG.showPricing
        ? `Monthly plans start at ₹${SEO_CONFIG.startingMonthlyPriceInr.toLocaleString("en-IN")}/month.`
        : "We scope work after reviewing your profile and website — request a custom proposal for an exact quote."
    }`,
  },
  {
    q: "How long does local SEO take to show results?",
    a: "Results vary based on your category competition, current profile history, review count, and website health. Technical fixes and Google Business Profile updates are usually indexed within a few weeks, while stronger Map Pack and organic movement typically builds over several months of consistent work.",
  },
  {
    q: "How does local SEO differ from regular website SEO?",
    a: "Regular SEO focuses on ranking your website pages in standard organic search results across broader or national topics. Local SEO focuses on both the Google Map Pack (Google Business Profile) and geo-modified searches like 'service + Chennai' or 'near me' so nearby customers call or visit.",
  },
  {
    q: "Can you guarantee a #1 ranking on Google Maps?",
    a: "No ethical SEO agency can guarantee a #1 ranking on Google Maps or organic search. Google evaluates proximity, category relevance, and prominence dynamically for every searcher. We focus on controllable technical, profile, review, and content signals that improve visibility over time.",
  },
  {
    q: "What if my business serves multiple areas like Chrompet, Pallavaram, and Tambaram?",
    a: "If you have a single physical office, we optimise your primary Google Business Profile with accurate service areas and build genuinely distinct local landing pages on your website. If you operate separate staffed branches, each verified location can have its own profile and page.",
  },
  {
    q: "Do you help businesses outside Chennai as well?",
    a: "Yes. While our studio is in Chrompet, Chennai, we manage local SEO and Google Business Profile optimisation for clinics, retailers, and service businesses across Tamil Nadu and India.",
  },
  {
    q: "Will I need a website if I already have a Google Business Profile?",
    a: "A Google Business Profile alone can generate calls, but linking it to fast, service-specific website pages strengthens relevance signals, answers buyer questions in depth, and captures leads who compare websites before calling.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Local SEO Services",
  provider: {
    "@type": "ProfessionalService",
    "@id": "https://smartpixel.in/#organization",
    name: SEO_CONFIG.brandName,
    telephone: SEO_CONFIG.phoneRaw,
  },
  areaServed: [
    { "@type": "City", name: "Chennai" },
    { "@type": "AdministrativeArea", name: "Chrompet, Chennai" },
    { "@type": "AdministrativeArea", name: "Pallavaram, Chennai" },
    { "@type": "AdministrativeArea", name: "Tambaram, Chennai" },
  ],
  url: URL,
  description: DESCRIPTION,
};

const LocalSeoChennai = () => {
  return (
    <SeoPageLayout
      title={TITLE}
      description={DESCRIPTION}
      canonical={URL}
      h1={H1}
      breadcrumbs={[
        { name: "Home", url: "https://smartpixel.in/" },
        { name: "SEO Services Chennai", url: "https://smartpixel.in/seo-services-chennai" },
        { name: "Local SEO Services Chennai", url: URL },
      ]}
      schema={[serviceSchema]}
      ctaText="Request a Free SEO Audit →"
      intro={
        <div className="space-y-4">
          <p>
            <strong>Local SEO services in Chennai</strong> help clinics, retail
            stores, educational institutes, restaurants, and home or B2B service
            businesses appear in Google Maps and local search results when nearby
            customers are ready to call, request directions, or book.
          </p>
          <p>
            Instead of chasing broad national traffic that never converts into
            walk-ins or local enquiries, Smart Pixel connects your{" "}
            <Link to="/seo-services-chennai" className="text-accent underline">
              overall Chennai SEO strategy
            </Link>{" "}
            with Google Business Profile optimisation, clean local service pages,
            consistent directory citations, and practical review workflows.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/contact"
              onClick={() =>
                trackEvent("audit_request", {
                  page: "/local-seo-services-chennai",
                  service: "Local SEO Chennai",
                })
              }
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Request a Free SEO Audit
            </Link>
            <a
              href={buildWhatsAppUrl("Local SEO Services", "Chennai")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  page: "/local-seo-services-chennai",
                  service: "Local SEO Chennai",
                })
              }
              className="inline-flex items-center px-5 py-2.5 rounded-lg border border-border text-foreground font-semibold text-sm hover:border-accent hover:text-accent transition-colors"
            >
              WhatsApp Our SEO Team
            </a>
          </div>
        </div>
      }
      sections={[
        {
          h2: "Who Needs Local SEO in Chennai",
          body: (
            <div className="space-y-3">
              <p>
                Local SEO matters most when your revenue comes from customers
                within a specific radius or city catchment. In Chennai, that
                includes:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Clinics, dental practices, and diagnostic centres</strong>{" "}
                  where patients search by treatment plus neighbourhood.
                </li>
                <li>
                  <strong>Retail showrooms, boutiques, and jewellery stores</strong>{" "}
                  comparing collections online before visiting in person.
                </li>
                <li>
                  <strong>Coaching institutes, schools, and training centres</strong>{" "}
                  where parents and students check reviews and proximity.
                </li>
                <li>
                  <strong>Restaurants, cafes, and cloud kitchens</strong> relying on
                  Google Maps discovery, hours, and menu clarity.
                </li>
                <li>
                  <strong>Home services, contractors, and B2B suppliers</strong>{" "}
                  needing direct phone calls and WhatsApp quote requests.
                </li>
              </ul>
            </div>
          ),
        },
        {
          h2: "Google Business Profile Setup & Optimisation",
          body: (
            <div className="space-y-3">
              <p>
                Your Google Business Profile (GBP) is often the first thing a
                Chennai customer sees—sometimes before they ever click your
                website. Many profiles underperform because they were set up once
                with a broad primary category and left untouched.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Primary and secondary category alignment:</strong>{" "}
                  choosing the exact Google categories that match your highest-margin
                  services without keyword-stuffing your business name.
                </li>
                <li>
                  <strong>Complete service & product entries:</strong> structured
                  descriptions, realistic pricing notes where helpful, and direct
                  landing-page links.
                </li>
                <li>
                  <strong>Authentic photo cadence & Q&amp;A management:</strong>{" "}
                  real storefront, team, and work photos plus pre-answered common
                  customer questions (timings, parking, appointment rules).
                </li>
                <li>
                  <strong>Regular Google Posts & holiday hours:</strong> keeping
                  your profile active and accurate so customers do not arrive to a
                  closed shutter.
                </li>
              </ul>
            </div>
          ),
        },
        {
          h2: "How Google Maps Ranking Works (Relevance, Distance, Prominence)",
          body: (
            <div className="space-y-3">
              <p>
                Google evaluates local Map Pack results around three core signals:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Relevance:</strong> how closely your Google Business
                  Profile categories, services, and linked website pages match what
                  the person actually searched for.
                </li>
                <li>
                  <strong>Distance:</strong> how close your verified business
                  address is to the searcher (or the neighbourhood named in their
                  query). You cannot fake distance, which is why accurate area
                  pages matter for neighbouring suburbs.
                </li>
                <li>
                  <strong>Prominence:</strong> how well-known and trusted your
                  business appears online—shaped by review volume and recency,
                  consistent directory citations, local mentions, and organic
                  website authority.
                </li>
              </ul>
            </div>
          ),
        },
        {
          h2: "Local On-Page SEO, Service Pages & Citations (NAP)",
          body: (
            <div className="space-y-3">
              <p>
                Google cross-checks your Google Business Profile against your
                website and external directories. If your site puts every service on
                a single generic page—or lists three different phone numbers across
                directories—both crawlers and buyers lose confidence.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Dedicated service & area pages:</strong> clean URLs,
                  unique local context, clear H1/H2 hierarchy, embedded directions,
                  and fast mobile tap-to-call buttons.
                </li>
                <li>
                  <strong>Consistent Name, Address, Phone (NAP):</strong> matching
                  your exact business details across your website footer, schema
                  markup, Justdial, Sulekha, IndiaMART, and industry directories.
                </li>
                <li>
                  <strong>Technical clarity:</strong> prerendered HTML so search
                  crawlers read every word immediately, self-referencing canonicals,
                  and clean LocalBusiness / Service structured data.
                </li>
              </ul>
            </div>
          ),
        },
        {
          h2: "Review Generation, Local Content & Local Link Building",
          body: (
            <div className="space-y-3">
              <p>
                A steady stream of genuine customer reviews—and thoughtful owner
                replies—helps both Maps prominence and click-through rate. We set up
                simple post-service WhatsApp or QR review workflows (never fake or
                bought reviews) and help you respond naturally to feedback.
              </p>
              <p>
                On the website side, we publish locally relevant guides and FAQs
                that answer real buyer questions in Chennai, and pursue legitimate
                local citations, supplier/partner links, and industry listings rather
                than low-quality spam directories.
              </p>
            </div>
          ),
        },
        {
          h2: "Our 4-Step Local SEO Process & Monthly Reporting",
          body: (
            <div className="space-y-4">
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  <strong>Audit & Baseline:</strong> review Google Business Profile,
                  Search Console queries, technical indexing, and citation accuracy.
                </li>
                <li>
                  <strong>Foundation Fixes:</strong> clean up GBP categories, NAP
                  consistency, canonicals, and core service page structure.
                </li>
                <li>
                  <strong>Local Pages & Review System:</strong> build high-intent
                  service/area pages and launch a simple customer review workflow.
                </li>
                <li>
                  <strong>Monthly Tracking & Iteration:</strong> review Search
                  Console, GBP insights, and enquiry logs to refine pages.
                </li>
              </ol>
              <div className="rounded-xl border border-border bg-surface/30 p-5 space-y-2">
                <strong className="block text-foreground">
                  How We Separate Visibility From Real Leads in Monthly Reports
                </strong>
                <p className="text-sm">
                  We never blend vanity impressions with sales enquiries. Every
                  monthly report separates:
                </p>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>
                    <strong>Visibility metrics:</strong> Google Search impressions,
                    average keyword positions, and Google Maps profile views.
                  </li>
                  <li>
                    <strong>Lead &amp; interaction metrics:</strong> direct phone
                    calls from GBP, direction requests, website clicks, WhatsApp
                    clicks, and submitted enquiry forms.
                  </li>
                </ul>
              </div>
              <p className="text-sm">
                <strong>Pricing:</strong> {getMonthlySeoCtaLabel()}.{" "}
                <Link
                  to="/contact"
                  onClick={() =>
                    trackEvent("package_enquiry", {
                      page: "/local-seo-services-chennai",
                      service: "Local SEO Chennai",
                    })
                  }
                  className="text-accent underline font-medium"
                >
                  Talk to an SEO Specialist →
                </Link>
              </p>
            </div>
          ),
        },
        {
          h2: "Local SEO Area Pages & Related Resources",
          body: (
            <div className="space-y-3">
              <p>
                Explore our dedicated South Chennai local SEO pages and supporting
                guides:
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/seo-services-chrompet"
                  className="text-xs px-3.5 py-1.5 rounded-full border border-border bg-surface/40 hover:border-accent hover:text-accent transition-colors"
                >
                  SEO Services in Chrompet
                </Link>
                <Link
                  to="/seo-services-pallavaram"
                  className="text-xs px-3.5 py-1.5 rounded-full border border-border bg-surface/40 hover:border-accent hover:text-accent transition-colors"
                >
                  SEO Services in Pallavaram
                </Link>
                <Link
                  to="/seo-services-tambaram"
                  className="text-xs px-3.5 py-1.5 rounded-full border border-border bg-surface/40 hover:border-accent hover:text-accent transition-colors"
                >
                  SEO Services in Tambaram
                </Link>
                <Link
                  to="/seo-services-chennai"
                  className="text-xs px-3.5 py-1.5 rounded-full border border-border bg-surface/40 hover:border-accent hover:text-accent transition-colors"
                >
                  SEO Agency in Chennai
                </Link>
                <Link
                  to="/blog/local-seo-checklist-for-small-businesses"
                  className="text-xs px-3.5 py-1.5 rounded-full border border-border bg-surface/40 hover:border-accent hover:text-accent transition-colors"
                >
                  Local SEO Checklist
                </Link>
              </div>
            </div>
          ),
        },
      ]}
      faqs={faqs}
      internalLinks={[
        { label: "SEO Agency in Chennai", href: "/seo-services-chennai" },
        { label: "SEO Services Chrompet", href: "/seo-services-chrompet" },
        { label: "SEO Services Pallavaram", href: "/seo-services-pallavaram" },
        { label: "SEO Services Tambaram", href: "/seo-services-tambaram" },
        { label: "Web Design Chennai", href: "/services/web-design-chennai" },
        { label: "Request a Free SEO Audit", href: "/contact" },
      ]}
    />
  );
};

export default LocalSeoChennai;
