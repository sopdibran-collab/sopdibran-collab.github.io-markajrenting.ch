import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { generalFaq } from "@/lib/content/faq";
import { buildBreadcrumbSchema, buildFaqPageSchema } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "FAQ plâtrerie, peinture, isolation",
  description:
    "Devis, délais, zones, assurances et finitions Q2 à Q4. Markaj Renting SA, Fribourg, 079 430 18 13.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ label: "FAQ" }]),
          buildFaqPageSchema(generalFaq),
        ]}
      />
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "FAQ" }]} />
      </div>

      <Hero
        title="Questions fréquentes"
        subtitle="Devis, délais, zones, assurances et finitions. Siège à Fribourg, 079 430 18 13."
      />

      <FaqSection
        items={generalFaq}
        intro="Sinon : 079 430 18 13, info@markajrenting.ch, ou le formulaire de contact."
      />

      <CtaBanner />
    </>
  );
}
