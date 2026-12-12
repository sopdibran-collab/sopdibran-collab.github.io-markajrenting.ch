import Image from "next/image";

import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AudienceStrip } from "@/components/sections/AudienceStrip";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { MethodSteps } from "@/components/sections/MethodSteps";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildBreadcrumbSchema } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Entreprise familiale de second œuvre",
  description:
    "Markaj Renting SA : entreprise familiale de second œuvre créée en 2018 à Fribourg, 20 collaborateurs, plâtriers, peintres et apprentis. Suisse romande.",
  path: "/a-propos",
});

const timeline = [
  { year: "2018", text: "Création à Fribourg. Plâtrerie et peinture." },
  { year: "Lots", text: "Isolation, faux-plafonds, rénovation et façades s'ajoutent à la plâtrerie et à la peinture." },
  { year: "Aujourd'hui", text: "20 collaborateurs, Route de Schiffenen 40, 1700 Fribourg. Chantiers en Suisse romande." },
];

const values = [
  { title: "Réception", description: "Avant de quitter le chantier : planéité, joints, raccords, propreté." },
  { title: "Devis", description: "Gratuit. Réponse sous 5 jours ouvrés." },
  { title: "Siège", description: "Route de Schiffenen 40, 1700 Fribourg. Lundi au vendredi, 7h–17h." },
  { title: "Finition", description: "Le niveau Q2, Q3 ou Q4 est celui du devis ou du cahier des charges." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ label: "À propos" }])} />
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "À propos" }]} />
      </div>

      <Hero
        title="Entreprise de plâtrerie et peinture à Fribourg"
        subtitle="Markaj Renting SA, créée en 2018 à Fribourg, compte 20 collaborateurs. Plâtrerie, peinture, faux-plafonds, isolation, rénovation et façades en Suisse romande."
      />

      <Section background="white">
        <div className="max-w-prose">
          <h2 className="type-h2 text-markaj-primary">
            Qui est Markaj Renting SA ?
          </h2>
          <p className="mt-4 font-body text-body-lg text-markaj-primary">
            Markaj Renting SA est une entreprise familiale basée à Fribourg. Elle pose la plâtrerie,
            la peinture, les faux-plafonds, l&apos;isolation, la rénovation intérieure et les façades.
            Depuis 2018, les chantiers concernent des particuliers, des régies, des architectes
            et des entreprises en Suisse romande.
          </p>
          <p className="mt-4 font-body text-body-lg text-markaj-primary">
            L&apos;équipe compte des plâtriers, des peintres, des chefs d&apos;équipe et des apprentis.
            Arbis Mueller en est le responsable commercial.
          </p>
        </div>
      </Section>

      <Section background="crepi" texture="crepi">
        <SectionHeading subtitle="Histoire" title="Créée en 2018" />
        <div className="space-y-8">
          {timeline.map((item) => (
            <div key={item.year} className="flex gap-6 border-l-2 border-markaj-primary/30 pl-8">
              <span className="shrink-0 font-heading text-heading-4 text-markaj-primary">{item.year}</span>
              <p className="font-body text-body text-markaj-primary">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="white">
        <SectionHeading
          subtitle="Équipe"
          title="20 collaborateurs"
          intro="Plâtriers, peintres, chefs d'équipe et apprentis."
        />
        <p className="max-w-prose font-body text-body-lg text-markaj-primary">
          Les chantiers couvrent les cloisons BA13 et les finitions Q3 ou Q4, la peinture intérieure
          et les façades, les doublages isolants et la pose de faux-plafonds.
        </p>
        <figure className="mt-10 max-w-xl">
          <div className="overflow-hidden border border-markaj-primary/15">
            <Image
              src="/equipe/preparation-chantier.webp"
              alt="Arbis Mueller, responsable commercial, prépare un chantier avec les collaborateurs autour des plans"
              width={1125}
              height={1050}
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 font-body text-caption uppercase tracking-[0.14em] text-markaj-primary">
            Arbis Mueller, responsable commercial, avec des collaborateurs, préparation de chantier
          </figcaption>
        </figure>
      </Section>

      <Section background="surface">
        <SectionHeading subtitle="Repères" title="Ce qui figure au devis" />
        <div className="grid gap-8 md:grid-cols-2">
          {values.map((value) => (
            <div key={value.title}>
              <h3 className="type-h3 text-markaj-primary">{value.title}</h3>
              <p className="mt-2 font-body text-body text-markaj-primary">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <AudienceStrip />
      <MethodSteps />
      <CtaBanner />
    </>
  );
}
