import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Facilities from "@/components/Facilities";
import Plans from "@/components/Plans";
import Trainers from "@/components/Trainers";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Branches from "@/components/Branches";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { site, branches } from "@/lib/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Facilities />
        <Plans />
        <Trainers />
        <Gallery />
        <Reviews />
        <Branches />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  description: site.description,
  telephone: site.primaryPhone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Hisn - W4",
    addressLocality: "Abu Dhabi",
    addressCountry: "AE",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating,
    reviewCount: site.reviewCount,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: [site.socials.instagram, site.socials.facebook],
  department: branches.map((b) => ({
    "@type": "HealthAndBeautyBusiness",
    name: `${site.name} — ${b.name}`,
    telephone: b.phone,
    address: { "@type": "PostalAddress", streetAddress: b.area, addressCountry: "AE" },
  })),
};
