import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Nav from "@/components/Nav";
import CaseStudies from "@/components/CaseStudies";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WeightedHeading from "@/components/WeightedHeading";

const Portfolio = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://smartpixel.in/" },
      { "@type": "ListItem", position: 2, name: "Our Work", item: "https://smartpixel.in/our-work" },
    ],
  };

  return (
    <main className="bg-background text-foreground">
      <Helmet>
        <title>Our Work — Web & App Case Studies | SmartPixel</title>
        <meta
          name="description"
          content="Before and after web design, ecommerce and SEO case studies from SmartPixel in Chennai. Real client projects built to convert."
        />
        <link rel="canonical" href="https://smartpixel.in/our-work" />
        <meta property="og:title" content="Our Work — Web & App Case Studies | SmartPixel" />
        <meta property="og:description" content="Before and after web design, ecommerce and SEO case studies from SmartPixel in Chennai." />
        <meta property="og:url" content="https://smartpixel.in/our-work" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Nav />
      <div className="pt-24" />
      <header className="px-5 sm:px-10 lg:px-20 pt-12 w-full">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
          <Link to="/" className="hover:text-accent font-semibold transition-colors">Home</Link>
          <span className="mx-2 text-accent">/</span>
          <span className="text-foreground/70 font-medium">Our Work</span>
        </nav>
        <WeightedHeading text="Our Work — Web, App & E-commerce Case Studies" className="text-4xl sm:text-5xl lg:text-6xl leading-tight" />
      </header>
      <CaseStudies showAllByDefault />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Portfolio;
