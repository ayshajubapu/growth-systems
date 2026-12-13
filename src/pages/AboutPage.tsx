import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Nav from "@/components/Nav";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WeightedHeading from "@/components/WeightedHeading";

const AboutPage = () => (
  <main className="bg-background text-foreground">
    <Helmet>
      <title>About SmartPixel | Website Development Company in Chennai</title>
      <meta
        name="description"
        content="SmartPixel is a Chrompet, Chennai web design, ecommerce, app & SEO agency building conversion-focused digital systems for businesses."
      />
      <meta
        name="keywords"
        content="about SmartPixel, Chennai web company, website developer Chennai, ecommerce company Chennai, app development Chennai"
      />
      <link rel="canonical" href="https://smartpixel.in/about" />
      <meta property="og:title" content="About SmartPixel | Premium Digital Agency Chennai" />
      <meta
        property="og:description"
        content="Industry-grade tools. Clean code. Smart systems. Learn how SmartPixel helps businesses grow online."
      />
      <meta property="og:url" content="https://smartpixel.in/about" />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SmartPixel",
          url: "https://smartpixel.in",
          logo: "https://smartpixel.in/logo.png",
          sameAs: [
            "https://www.instagram.com/smartpiixel/",
            "https://www.threads.net/@smartpiixel",
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://smartpixel.in/" },
            { "@type": "ListItem", position: 2, name: "About", item: "https://smartpixel.in/about" },
          ],
        })}
      </script>
    </Helmet>

    <Nav />
    <div className="pt-24" />
    <header className="px-5 sm:px-10 lg:px-20 pt-12 w-full">
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
        <Link to="/" className="hover:text-accent font-semibold transition-colors">Home</Link>
        <span className="mx-2 text-accent">/</span>
        <span className="text-foreground/70 font-medium">About</span>
      </nav>
      <WeightedHeading text="About SmartPixel — Chennai's Conversion-focused Web & App Studio" className="text-4xl sm:text-5xl lg:text-6xl leading-tight" />
    </header>
    <About />
    <Testimonials />
    <FinalCTA />
    <Footer />
  </main>
);

export default AboutPage;