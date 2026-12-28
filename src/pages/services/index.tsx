import { usePageTitle } from "@/hooks/use-page-title";
import { Header } from "@/components/header";
import { ServicesPage } from "@/components/sections/services-page";
import { Footer } from "@/components/sections/footer";
import { SEO } from "@/components/seo/canonical-url";

export default function Services() {
  usePageTitle("Services | Tech Vexor", { suffix: null });

  const serviceSchema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Tech Vexor IT, AI and Digital Services",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Website Development", url: "https://www.techvexor.com/services/website-development" },
        { "@type": "ListItem", position: 2, name: "AI & Machine Learning", url: "https://www.techvexor.com/services/ai-ml" },
        { "@type": "ListItem", position: 3, name: "Digital Marketing & SEO", url: "https://www.techvexor.com/services/digital-marketing" },
        { "@type": "ListItem", position: 4, name: "Cloud Solutions", url: "https://www.techvexor.com/services/cloud-solutions" },
        { "@type": "ListItem", position: 5, name: "IT Consulting", url: "https://www.techvexor.com/services/it-consulting" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What services does Tech Vexor provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tech Vexor provides website development, custom software, AI and automation, cloud solutions, cybersecurity, IT consulting, SEO, digital marketing, mobile apps, and lead generation.",
          },
        },
        {
          "@type": "Question",
          name: "Which industries does Tech Vexor support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tech Vexor supports manufacturing, beverage production, finance and credit unions, healthcare, retail, education, logistics, real estate, and other growing businesses.",
          },
        },
        {
          "@type": "Question",
          name: "How can I request a Tech Vexor service quote?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Use the website contact page or call +91-7895849990 to discuss requirements. Tech Vexor can then prepare a scoped proposal and timeline.",
          },
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="IT, AI, Website & Digital Marketing Services"
        description="Explore Tech Vexor's website development, AI, cloud, cybersecurity, IT consulting, SEO, and digital marketing services for growing businesses."
        keywords="IT services, website development services, AI solutions, digital marketing services, SEO services, cloud solutions, IT consulting, custom software development"
        schema={serviceSchema}
      />
      <Header />
      <ServicesPage />
      <Footer />
    </div>
  );
}