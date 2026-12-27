import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Industries from "@/components/Industries";
import Work from "@/components/Work";
import KeyProjects from "@/components/KeyProjects";
import Process from "@/components/Process";
import Stack from "@/components/Stack";
import Fit from "@/components/Fit";
import Ask from "@/components/Ask";
import Estimator from "@/components/Estimator";
import Compare from "@/components/Compare";
import Engagements from "@/components/Engagements";
import Clients from "@/components/Clients";
import Reach from "@/components/Reach";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const SITE_URL = "https://consoliae.com";

// Page-specific structured data; the Organization graph lives in the root layout.
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who owns the code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You do, from the first commit. Repositories live in your organisation and we work inside it.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if we stop working together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A four-week handover: runbooks, architecture decision records, credential transfer and two weeks of shadowing with whoever takes over.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Header />
      <main id="top">
        <Hero />
        <Capabilities />
        <Industries />
        <Work />
        <KeyProjects />
        <Process />
        <Stack />
        <Fit />
        <Ask />
        <Estimator />
        <Compare />
        <Engagements />
        <Clients />
        <Reach />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
