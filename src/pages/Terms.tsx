import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeightedHeading from "@/components/WeightedHeading";

const Terms = () => (
  <main className="bg-background text-foreground">
    <Helmet>
      <title>Terms of Service | SmartPixel Chennai</title>
      <meta name="description" content="Terms of service for engaging SmartPixel for website, app, ecommerce and SEO services in Chennai." />
      <link rel="canonical" href="https://smartpixel.in/terms" />
      <meta name="robots" content="index, follow" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://smartpixel.in/" },
            { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://smartpixel.in/terms" },
          ],
        })}
      </script>
    </Helmet>
    <Nav />
    <article className="pt-32 pb-20 px-5 sm:px-10 lg:px-20 max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
        <Link to="/" className="hover:text-accent font-semibold transition-colors">Home</Link>
        <span className="mx-2 text-accent">/</span>
        <span className="text-foreground/70 font-medium">Terms of Service</span>
      </nav>
      <WeightedHeading text="Terms of Service" className="text-4xl sm:text-5xl mb-8" />
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>By engaging SmartPixel for any services, you agree to the terms below.</p>
        <h2 className="font-display text-2xl text-foreground">Scope of work</h2>
        <p>Each project is defined by a written quote or proposal. Any change in scope may affect timeline and cost.</p>
        <h2 className="font-display text-2xl text-foreground">Payments</h2>
        <p>50% advance to start, balance on delivery unless agreed otherwise. All prices in INR, GST extra where applicable.</p>
        <h2 className="font-display text-2xl text-foreground">Intellectual property</h2>
        <p>Final deliverables transfer to you on full payment. We retain rights to showcase work in our portfolio unless agreed otherwise.</p>
        <h2 className="font-display text-2xl text-foreground">Warranty</h2>
        <p>30-day bug-fix window after launch. Beyond that, support is via a maintenance plan.</p>
        <h2 className="font-display text-2xl text-foreground">Liability</h2>
        <p>Our maximum liability is limited to fees paid for the specific project.</p>
        <h2 className="font-display text-2xl text-foreground">Governing law</h2>
        <p>These terms are governed by the laws of India. Disputes are subject to Chennai jurisdiction.</p>
      </div>
    </article>
    <Footer />
  </main>
);

export default Terms;
