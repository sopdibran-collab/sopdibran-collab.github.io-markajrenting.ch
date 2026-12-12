import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { RealisationCard } from "@/components/sections/RealisationCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { realisations } from "@/lib/content/realisations";
import { buildBreadcrumbSchema } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Réalisations à Genève et Suisse romande",
  description:
    "Chantiers documentés : plateaux de bureaux OMS, circulations tertiaires, surélévation rue de Lausanne 119 à Genève. Photos de nos équipes.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ label: "Réalisations" }])} />
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Réalisations" }]} />
      </div>

      <Hero
        title="Nos réalisations"
        subtitle="Quatre chantiers publiés : plateaux OMS à Genève (2024), circulations tertiaires (2024), rue de Lausanne 119 (2022-2023), Credit Suisse rue du Rhône (2016-2017)."
        primaryCta={{ label: "Devis gratuit", href: "/contact#formulaire" }}
        secondaryCta={{ label: "Nos services", href: "/services" }}
        image={{
          src: "/equipe/preparation-chantier.webp",
          alt: "Équipe Markaj Renting SA en préparation de chantier",
        }}
      />

      <Section background="white" texture="paint">
        <AnimateIn>
          <SectionHeading
            subtitle="Portfolio"
            title="Chantiers avec lieu, année et photos"
            intro="Le crédit photo est sous chaque fiche. Certaines images de projets livrés viennent d'une source externe."
          />
        </AnimateIn>
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {realisations.map((project, index) => (
            <RealisationCard
              key={project.id}
              project={project}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>
        <p className="mt-10 max-w-prose font-body text-caption text-markaj-primary">
          Les photos de chantier sont prises par nos équipes. Lorsqu&apos;une image de projet livré
          provient d&apos;une source externe, le crédit figure sur la fiche.
        </p>
      </Section>

      <CtaBanner
        title="Un projet similaire au vôtre ?"
        description="Décrivez votre chantier : nous vous recontactons sous 5 jours ouvrés pour un devis gratuit et une visite sur site si besoin."
      />
    </>
  );
}
