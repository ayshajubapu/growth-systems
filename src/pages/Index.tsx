import { Helmet } from "react-helmet-async";
import Nav from "@/components/Nav";
import HorizontalScroll from "@/components/HorizontalScroll";
import ServicesDeep from "@/components/ServicesDeep";
import CaseStudies from "@/components/CaseStudies";

import Testimonials from "@/components/Testimonials";
import Insights from "@/components/Insights";
import About from "@/components/About";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
      "@id": "https://smartpixel.in/#organization",
      name: "SmartPixel",
      alternateName: ["SmartPixel Web Agency", "Pixel Chennai"],
      url: "https://smartpixel.in/",
      image: "https://smartpixel.in/og-banner.jpg",
      logo: {
        "@type": "ImageObject",
        "@id": "https://smartpixel.in/#logo",
        url: "https://smartpixel.in/logo.png",
        contentUrl: "https://smartpixel.in/logo.png",
        width: 512,
        height: 512,
        caption: "SmartPixel logo",
      },
      description:
        "SmartPixel is a Chennai web design, SEO, and digital marketing agency in Chrompet building websites, ecommerce stores, mobile apps, and WhatsApp automation.",
      foundingDate: "2023",
      founder: { "@id": "https://smartpixel.in/#founder" },
      telephone: ["+91-9886069488", "+91-9164975073"],
      email: "workwithsmartpixel@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Chrompet",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600044",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "12.9516",
        longitude: "80.2012",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      priceRange: "₹₹",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Chrompet, Chennai" },
        { "@type": "AdministrativeArea", name: "Tambaram, Chennai" },
        { "@type": "AdministrativeArea", name: "Pallavaram, Chennai" },
        { "@type": "AdministrativeArea", name: "Guindy, Chennai" },
        { "@type": "AdministrativeArea", name: "T Nagar, Chennai" },
        { "@type": "AdministrativeArea", name: "Saidapet, Chennai" },
        { "@type": "AdministrativeArea", name: "Nungambakkam, Chennai" },
        { "@type": "AdministrativeArea", name: "Chitlapakkam, Chennai" },
      ],
      sameAs: [
        "https://www.instagram.com/smartpiixel/",
        "https://www.threads.net/@smartpiixel",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://smartpixel.in/#founder",
      name: "Aysha",
      jobTitle: "Founder, Web & SEO Strategist",
      worksFor: { "@id": "https://smartpixel.in/#organization" },
      sameAs: ["https://www.instagram.com/smartpiixel/"],
    },
    {
      "@type": "WebSite",
      "@id": "https://smartpixel.in/#website",
      url: "https://smartpixel.in/",
      name: "SmartPixel",
      publisher: { "@id": "https://smartpixel.in/#organization" },
      inLanguage: "en-IN",
    },
  ],
};

const Index = () => {
  return (
    <main className="bg-background text-foreground">
      <Helmet>
        <title>SmartPixel – Web Design, SEO & Digital Marketing Chennai</title>
        <meta
          name="description"
          content="SmartPixel (Pixel Chennai) is a Chrompet-based web design, SEO, ecommerce, app development, and digital marketing agency for Chennai businesses."
        />
        <link rel="canonical" href="https://smartpixel.in/" />
        <meta property="og:title" content="SmartPixel – Web Design, SEO & Digital Marketing Chennai" />
        <meta
          property="og:description"
          content="SmartPixel (Pixel Chennai) is a Chrompet-based web design, SEO, ecommerce, app development, and digital marketing agency for Chennai businesses."
        />
        <meta property="og:url" content="https://smartpixel.in/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="SmartPixel – Web Design, SEO & Digital Marketing Chennai" />
        <meta
          name="twitter:description"
          content="SmartPixel (Pixel Chennai) is a Chrompet-based web design, SEO, ecommerce, app development, and digital marketing agency for Chennai businesses."
        />
        <script type="application/ld+json">{JSON.stringify(HOME_SCHEMA)}</script>
      </Helmet>

      <Nav />
      <HorizontalScroll />
      <CaseStudies />
      <ServicesDeep />
      <Testimonials />
      <Insights />
      <About />
      <Faq />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
