import LocationPage from "./LocationPage";

/**
 * Each area page includes:
 * - Title <= 60 chars, Meta description <= 155 chars
 * - 300+ words of genuinely unique area-specific copy (localNote + extraParagraphs + FAQs)
 * - Relevant case study link and parent service link
 * - No invented client names, results or statistics.
 */

export const Pallavaram = () => (
  <LocationPage
    area="Pallavaram"
    slug="pallavaram"
    landmark="Pallavaram Market"
    title="Web Design Company in Pallavaram, Chennai | SmartPixel"
    headline="Web Design Company in Pallavaram, Chennai"
    metaDescription="Web design company in Pallavaram, Chennai. Fast mobile websites, ecommerce stores & local SEO from our nearby Chrompet studio."
    localNote="Pallavaram sits at a busy commercial junction along GST Road, connecting the airport corridor, Pallavaram Market, Zamin Pallavaram, and Old Pallavaram. Businesses here—from dental clinics and diagnostic centres to wholesalers, hardware suppliers, and coaching institutes—rely heavily on walk-in and phone enquiries from commuters and nearby residents."
    extraParagraphs={[
      "Because SmartPixel operates just one stop away in Chrompet, we work closely with Pallavaram business owners on in-person discovery, real photography of your storefront or team, and structuring pages around the exact services customers search for. Instead of generic brochure templates, we build fast mobile-first sites with click-to-call buttons, WhatsApp enquiry flows, and Google Maps integration.",
      "For Pallavaram businesses serving both neighbourhood shoppers and wider South Chennai clients, we pair clean site architecture with technical SEO foundations: schema markup, local landing pages, fast Core Web Vitals, and consistent business details aligned with your Google Business Profile.",
    ]}
    caseStudy={{
      summary: "See how we structured a local Chennai service website for search visibility and direct enquiries:",
      label: "Read the VJ Real Estate case study",
      href: "/case-studies/vj-real-estate",
    }}
    faqs={[
      {
        q: "What does a web design company in Pallavaram provide?",
        a: "We plan, design, and build business websites, ecommerce stores, landing pages, and custom web apps with mobile-first layouts, WhatsApp enquiry capture, and technical SEO foundations.",
      },
      {
        q: "How much does a website cost in Pallavaram?",
        a: "Business websites start from ₹15,000, while ecommerce stores and custom web applications start from ₹25,000+ depending on pages, integrations, and features.",
      },
      {
        q: "Can we meet in person near Pallavaram?",
        a: "Yes. Our studio is in nearby Chrompet, so we can meet at your Pallavaram office or our studio for project kickoffs, content reviews, and training.",
      },
      {
        q: "Do you set up Google Business Profile and local SEO for Pallavaram?",
        a: "Yes. We align your website's service pages, metadata, and LocalBusiness schema with your Google Business Profile so nearby customers find accurate hours, directions, and services.",
      },
    ]}
  />
);

export const Tambaram = () => (
  <LocationPage
    area="Tambaram"
    slug="tambaram"
    landmark="Tambaram Sanatorium"
    title="Web Design Company in Tambaram, Chennai | SmartPixel"
    headline="Web Design Company in Tambaram, Chennai"
    metaDescription="Web design company in Tambaram, Chennai. High-converting websites for clinics, retail & coaching centres around West & East Tambaram."
    localNote="Tambaram's commercial belt stretches across West Tambaram bus terminus, Tambaram Sanatorium, Selaiyur, and East Tambaram. Clinics, pharmacies, educational institutes, and retail showrooms here compete for neighbourhood searchers who are already nearby and comparing two or three options on their phones."
    extraParagraphs={[
      "Chasing broad national keywords puts a Tambaram business up against massive aggregators. Instead, we structure your website around high-intent local patterns: dedicated service pages, clear doctor or course schedules, transparent fee or consultation details, and instant WhatsApp booking.",
      "From our Chrompet studio—just 10 minutes down GST Road—we help Tambaram businesses replace slow, outdated sites with fast React and modern web builds that load cleanly on mobile networks and turn local search impressions into phone calls.",
    ]}
    caseStudy={{
      summary: "See how we helped a Chennai clinic stop wasting ad spend and convert local searchers:",
      label: "Read the Chennai clinic Google Ads & landing page breakdown",
      href: "/blog/how-we-stopped-chennai-clinic-wasting-google-ads",
    }}
    faqs={[
      {
        q: "Why target local keywords instead of broad city-wide terms in Tambaram?",
        a: "Broad terms are dominated by national directories. Specific service-plus-Tambaram pages reach buyers with immediate local intent who are ready to visit or call.",
      },
      {
        q: "Do you build websites for clinics and coaching centres in Tambaram?",
        a: "Yes. We structure healthcare and education sites around appointment booking, service lists, timings, directions, and direct call or WhatsApp actions.",
      },
      {
        q: "How long does a Tambaram business website take to launch?",
        a: "Standard business websites typically launch in 1 to 2 weeks once content and approvals are ready; ecommerce and custom portals take 2 to 4 weeks.",
      },
    ]}
  />
);

export const Chrompet = () => (
  <LocationPage
    area="Chrompet"
    slug="chrompet"
    landmark="MIT Chrompet"
    title="Web Design Company in Chrompet, Chennai | SmartPixel"
    headline="Web Design Company in Chrompet, Chennai"
    metaDescription="Web design company in Chrompet, Chennai. Meet our studio in person for custom websites, ecommerce stores & local SEO that drive enquiries."
    localNote="Chrompet is SmartPixel's home base. Situated around GST Road, MIT Chrompet, Radha Nagar, and Nehru Nagar, we work directly with local retailers, healthcare clinics, coaching centres, and growing D2C brands who want an agency they can actually sit down with."
    extraParagraphs={[
      "Being locally based in Chrompet means we can hold in-person discovery workshops, shoot authentic photos of your shop or products when needed, and iterate quickly without agency handoff delays. Every website we build starts from your real enquiry workflow—whether that is WhatsApp quote requests, table/appointment bookings, or full online checkout.",
      "We also bake technical SEO into the build from day one: clean semantic headings, fast mobile rendering, structured data, and local Chrompet search signals so your business shows up when nearby customers search.",
    ]}
    caseStudy={{
      summary: "Explore how we built an SEO-first web studio and launched organic-ranking client sites:",
      label: "Read our Made in Sivakasi SEO case study",
      href: "/blog/made-in-sivakasi-seo-from-scratch",
    }}
    faqs={[
      {
        q: "Where is SmartPixel located in Chrompet?",
        a: "SmartPixel is based in Chrompet, Chennai (600044). Message us on WhatsApp or call +91 98860 69488 to schedule an in-person meeting.",
      },
      {
        q: "Can you photograph my Chrompet shop or products for the site?",
        a: "Yes. Because we are right here in Chrompet, we can arrange on-site shoots so your website uses real storefront and product photography instead of stock images.",
      },
      {
        q: "What helps a Chrompet business rank in local Google searches?",
        a: "An accurate Google Business Profile, consistent NAP details, genuine customer reviews, fast mobile pages, and dedicated local service content all work together.",
      },
    ]}
  />
);

export const Guindy = () => (
  <LocationPage
    area="Guindy"
    slug="guindy"
    landmark="Guindy Industrial Estate"
    title="Web Design Company in Guindy, Chennai | B2B & Industrial"
    headline="Web Design Company in Guindy, Chennai"
    metaDescription="Web design company in Guindy, Chennai. Credibility-led B2B websites for SIDCO Industrial Estate firms & offices that convert enquiries."
    localNote="Guindy is Chennai's industrial and B2B nerve centre, home to Guindy Industrial Estate, SIDCO units, engineering firms, logistics providers, and corporate offices along Mount Road and Olympia Tech Park. B2B buyers evaluating a Guindy supplier look for technical credibility, certifications, and fast spec access before ever picking up the phone."
    extraParagraphs={[
      "Many industrial and B2B websites fail because they hide capabilities inside heavy PDFs or outdated multi-megabyte themes. We build structured B2B websites for Guindy companies with dedicated pages per product line, ISO/quality certifications, downloadable spec sheets gated or paired with RFQ forms, and clear plant/office contact details.",
      "Search volume in B2B is smaller than consumer retail, but each enquiry is high-value. By separating capabilities, industries served, and technical specifications into crawlable pages, your Guindy firm can capture procurement searches across India and export markets.",
    ]}
    caseStudy={{
      summary: "See how we rebuilt a Chennai commercial website to capture structured enquiries:",
      label: "View the VJ Real Estate case study",
      href: "/case-studies/vj-real-estate",
    }}
    faqs={[
      {
        q: "Do you build B2B and manufacturing websites for Guindy companies?",
        a: "Yes. We design B2B websites around capabilities, machinery/process pages, certifications, industries served, and structured Request-for-Quote (RFQ) forms.",
      },
      {
        q: "Can you integrate product catalogues and spec-sheet downloads?",
        a: "Yes. We can build searchable product catalogues and downloadable specification PDFs with optional lead-capture forms.",
      },
      {
        q: "Is SEO worthwhile for a Guindy B2B manufacturer?",
        a: "Yes. Procurement managers search for specific part types, tolerances, and industrial services. Dedicated capability pages help you rank for those commercial queries.",
      },
    ]}
  />
);

export const TNagar = () => (
  <LocationPage
    area="T Nagar"
    slug="t-nagar"
    landmark="Pondy Bazaar"
    title="Web Design Company in T Nagar, Chennai | Retail & Ecommerce"
    headline="Web Design Company in T Nagar, Chennai"
    metaDescription="Web design company in T Nagar, Chennai. Fast mobile websites & ecommerce for Pondy Bazaar showrooms, jewellery & boutiques."
    localNote="T Nagar—spanning Pondy Bazaar, Ranganathan Street, Usman Road, and North Usman Road—is Chennai's busiest retail hub for jewellery, silk sarees, boutiques, and lifestyle showrooms. Shoppers frequently browse collections on mobile before visiting a showroom or ordering online."
    extraParagraphs={[
      "For T Nagar showrooms and D2C brands, slow-loading carousels and clunky mobile menus cost real footfall and cart completions. We design fast, visually refined retail and ecommerce websites that showcase collections clearly, load quickly on 4G connections, and make WhatsApp video-shopping or store-visit directions effortless.",
      "Whether you need an online catalogue that drives showroom walk-ins or a full ecommerce store with Razorpay/Cashfree, GST invoicing, and Shiprocket shipping, we build around how T Nagar retail customers actually buy.",
    ]}
    caseStudy={{
      summary: "Read our analysis of what builds digital buyer trust for Chennai jewellery showrooms:",
      label: "Read the Chennai jewelry showroom trust guide",
      href: "/blog/chennai-jewelry-showroom-digital-trust-architecture",
    }}
    faqs={[
      {
        q: "Why does a T Nagar retail website need mobile-first speed?",
        a: "Most shoppers browse collections and check store directions on their phones. Fast, compressed imagery and clean mobile navigation directly improve enquiries and store visits.",
      },
      {
        q: "Can you set up online payments and GST invoicing for T Nagar stores?",
        a: "Yes. We integrate Razorpay, PayU, or Cashfree, GST-compliant invoicing, shipping rules, and WhatsApp order notifications.",
      },
      {
        q: "Can the website drive footfall to our physical T Nagar showroom?",
        a: "Yes. We highlight showroom timings, parking/directions, Google Maps embeds, and WhatsApp appointment booking for bridal or high-ticket consultations.",
      },
    ]}
  />
);

export const Saidapet = () => (
  <LocationPage
    area="Saidapet"
    slug="saidapet"
    landmark="Saidapet Court"
    title="Web Design Company in Saidapet, Chennai | SmartPixel"
    headline="Web Design Company in Saidapet, Chennai"
    metaDescription="Web design company in Saidapet, Chennai for clinics, advocates & consultants. Clear service pages with call & WhatsApp actions."
    localNote="Saidapet connects central and south Chennai along Anna Salai, with a dense mix of legal practices near Saidapet Court, medical clinics, educational institutions, and local service providers. Clients searching in Saidapet want immediate clarity on your expertise, office location, and consultation hours."
    extraParagraphs={[
      "Instead of bloated multi-page templates, we build focused service websites for Saidapet professionals: clear practice or treatment pages, factual credentials, embedded directions near Saidapet Metro/Court, and one-tap call or WhatsApp booking.",
      "Every page is structured with clean headings, schema markup, and fast mobile performance so your practice appears credibly when local clients search for services in Saidapet.",
    ]}
    caseStudy={{
      summary: "See how we structure local Chennai service websites for clarity and conversion:",
      label: "Explore our client work",
      href: "/our-work",
    }}
    faqs={[
      {
        q: "Do you build websites for advocates, clinics, and consultants in Saidapet?",
        a: "Yes. We build clean, factual websites with dedicated practice or service pages, office directions, and appointment enquiry forms.",
      },
      {
        q: "Can enquiries go straight to WhatsApp?",
        a: "Yes. We can add pre-filled WhatsApp enquiry buttons and optional automated responses for after-hours messages.",
      },
      {
        q: "How do I get more local enquiries in Saidapet?",
        a: "Combine dedicated service pages on a fast mobile site with an accurate Google Business Profile and consistent contact details.",
      },
    ]}
  />
);

export const Nungambakkam = () => (
  <LocationPage
    area="Nungambakkam"
    slug="nungambakkam"
    landmark="Khader Nawaz Khan Road"
    title="Web Design Company in Nungambakkam, Chennai | Custom Sites"
    headline="Web Design Company in Nungambakkam, Chennai"
    metaDescription="Web design company in Nungambakkam, Chennai. Bespoke, fast-loading websites for KNK Road boutiques, studios, clinics & restaurants."
    localNote="Nungambakkam—anchored by Khader Nawaz Khan (KNK) Road, Valluvar Kottam, and Sterling Road—is home to Chennai's design studios, boutique fashion labels, specialty clinics, fine-dining restaurants, and consulting firms. For brands in this neighbourhood, a generic template immediately undercuts perceived quality."
    extraParagraphs={[
      "We craft bespoke websites for Nungambakkam brands that pair restrained typography, editorial spacing, and real brand photography with fast Core Web Vitals. Visually rich sites do not have to be slow: we use WebP compression, lazy loading, and clean React/Vite code so pages feel effortless on every device.",
      "Beyond aesthetics, we structure every Nungambakkam site around measurable actions—table or consultation bookings, WhatsApp concierge enquiries, or curated ecommerce checkouts—backed by technical SEO.",
    ]}
    caseStudy={{
      summary: "Browse our recent custom web design builds for Chennai brands:",
      label: "View our web design portfolio",
      href: "/our-work",
    }}
    faqs={[
      {
        q: "What makes a Nungambakkam website feel bespoke rather than templated?",
        a: "Custom typography hierarchy, intentional whitespace, authentic photography, and interaction tailored to your brand rather than a stock theme.",
      },
      {
        q: "Can a visually rich website still load fast on mobile?",
        a: "Yes. Using WebP images, explicit dimensions, lazy loading below the fold, and minimal third-party scripts keeps load times fast.",
      },
      {
        q: "Do you build booking-focused sites for Nungambakkam clinics and restaurants?",
        a: "Yes. We integrate appointment forms, menu/service showcases, Google Maps, and WhatsApp booking flows.",
      },
    ]}
  />
);

export const Chitlapakkam = () => (
  <LocationPage
    area="Chitlapakkam"
    slug="chitlapakkam"
    landmark="Chitlapakkam Lake"
    title="Web Design Company in Chitlapakkam, Chennai | SmartPixel"
    headline="Web Design Company in Chitlapakkam, Chennai"
    metaDescription="Web design company in Chitlapakkam, Chennai. Affordable, mobile-friendly websites & local SEO for clinics, tutors & local services."
    localNote="Chitlapakkam is a thriving residential neighbourhood bordering Chrompet, Selaiyur, and Tambaram East. Tuition centres, dental and paediatric clinics, salons, fitness studios, and home-service providers around Chitlapakkam Lake and Main Road rely on neighbourhood word-of-mouth and local Google Maps searches."
    extraParagraphs={[
      "A focused 3-to-5 page website gives Chitlapakkam businesses credibility that a social profile alone cannot match—and strengthens your Google Business Profile rankings. We keep things practical: clear service descriptions, timings, fee or package overviews, and instant call or WhatsApp buttons.",
      "Because our Chrompet studio is minutes away from Chitlapakkam, we can meet locally to plan your site and launch it quickly without unnecessary complexity.",
    ]}
    caseStudy={{
      summary: "See how local Chennai businesses turn website visitors into direct enquiries:",
      label: "Read our lead-generation guide",
      href: "/blog/why-most-business-websites-never-generate-leads",
    }}
    faqs={[
      {
        q: "Is a website worth it for a small business in Chitlapakkam?",
        a: "Yes. A focused 3–5 page site validates your business, answers common parent/patient questions, and boosts your Google Business Profile visibility.",
      },
      {
        q: "How do I rank better in Chitlapakkam local search?",
        a: "Keep your Google Business Profile updated, collect genuine customer reviews, and link it to a fast, mobile-friendly website with clear service and area details.",
      },
      {
        q: "Do you build websites for tuition centres and clinics in Chitlapakkam?",
        a: "Yes. We build enquiry-focused sites showing subjects, timings, locations served, and one-tap WhatsApp or call actions.",
      },
    ]}
  />
);
