import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Reasons from "@/components/Reasons";
import Bento from "@/components/Bento";
import Work from "@/components/Work";
import TechMarquee from "@/components/TechMarquee";
import Join from "@/components/Join";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { translations } from "@/lib/content";

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: translations.id.faq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Reasons />
        <Bento />
        <Work />
        <TechMarquee />
        <Join />
        <Faq />
      </main>
      <CtaBanner />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
    </>
  );
}
