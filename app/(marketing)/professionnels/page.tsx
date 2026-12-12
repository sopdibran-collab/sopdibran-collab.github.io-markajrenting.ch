import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildBreadcrumbSchema } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Second œuvre pour régies et architectes",
  description:
    "Lots plâtrerie, peinture, faux-plafonds et isolation pour promoteurs, architectes, directions de travaux et régies. Devis par postes, finitions Q3 ou Q4.",
  path: "/professionnels",
});

const audiences = [
  {
    title: "Promoteurs et investisseurs",
    description:
      "Devis par postes : plâtrerie, peinture, faux-plafonds, isolation, façades. Le délai suit le planning du chantier.",
  },
  {
    title: "Architectes",
    description:
      "Niveaux Q3 ou Q4, isolation et acoustique selon le dossier. Coordination avec les autres corps d'état. Photos d'ossatures, de joints et de livraison sur la page Réalisations.",
  },
  {
    title: "Directions de travaux",
    description: "Un chef d'équipe sur le chantier. Point sur l'avancement, les réserves et le planning.",
  },
  {
    title: "Régies et gestionnaires",
    description:
      "Rénovations locatives et parties communes. Plâtrerie, peinture et isolation sur le même devis, planning pour limiter la gêne aux occupants.",
  },
];

const capabilities = [
  {
    title: "Effectif",
    text: "20 collaborateurs, siège à Fribourg depuis 2018. Chantiers en Suisse romande.",
  },
  {
    title: "Lots couverts",
    text: "Plâtrerie, peinture, faux-plafonds, isolation thermique et phonique, rénovation intérieure, façades.",
  },
  {
    title: "Cadre normatif",
    text: "Niveaux Q1 à Q4 (norme SIA 242) quand le devis les fixe. Épaisseur d'isolant selon le dossier. Acoustique SIA 181 seulement si le dossier la prévoit : le calcul reste au planificateur.",
  },
  {
    title: "Références",
    text: "Chantiers publiés : plateaux OMS à Genève (2024), circulations tertiaires (2024), rue de Lausanne 119 (2022-2023), Credit Suisse rue du Rhône (2016-2017). Photos sur la page Réalisations.",
  },
];

const process = [
  "Réception du cahier des charges / plans / planning général",
  "Offre détaillée par postes et clarification des niveaux de finition",
  "Coordination avec DT et autres lots (électricité, CVS, sols…)",
  "Exécution, contrôle qualité et réception avec procès-verbal des réserves",
];

export default function ProfessionnelsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ label: "Professionnels" }])} />
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Professionnels" }]} />
      </div>

      <Hero
        title="Second œuvre pour architectes, régies et entreprises"
        subtitle="Markaj Renting SA, créée en 2018 à Fribourg, 20 collaborateurs. Lots de plâtrerie, peinture, faux-plafonds, isolation et façades pour promoteurs, architectes, directions de travaux et régies."
      />

      <Section background="white">
        <div className="max-w-prose">
          <p className="font-body text-body-lg text-markaj-primary">
            Envoyez le cahier des charges, les plans ou le planning. L&apos;offre revient par postes,
            avec le niveau de finition.
          </p>
        </div>
      </Section>

      <Section background="surface" texture="paint">
        <SectionHeading
          subtitle="Clients"
          title="Promoteurs, architectes, directions de travaux, régies"
        />
        <div className="grid gap-8 md:grid-cols-2">
          {audiences.map((item) => (
            <div key={item.title} className="border-l-2 border-markaj-primary/20 pl-6">
              <h2 className="type-card-title text-markaj-primary">{item.title}</h2>
              <p className="mt-2 font-body text-body text-markaj-primary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="white">
        <SectionHeading
          subtitle="Capacité"
          title="Effectif, lots et chantiers publiés"
        />
        <div className="grid gap-8 md:grid-cols-2">
          {capabilities.map((item) => (
            <div key={item.title}>
              <h3 className="type-h3 text-markaj-primary">{item.title}</h3>
              <p className="mt-2 font-body text-body text-markaj-primary">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-prose font-body text-body text-markaj-primary">
          Voir aussi nos{" "}
          <Link href="/realisations" className="text-markaj-primary underline-offset-4 hover:underline">
            réalisations
          </Link>
          , la page{" "}
          <Link
            href="/qualite-normes"
            className="text-markaj-primary underline-offset-4 hover:underline"
          >
            qualité &amp; normes
          </Link>{" "}
          et nos guides techniques sur l&apos;
          <Link
            href="/blog/isolation-thermique-vs-phonique"
            className="text-markaj-primary underline-offset-4 hover:underline"
          >
            isolation thermique et phonique
          </Link>
          .
        </p>
      </Section>

      <Section background="crepi" texture="crepi">
        <SectionHeading subtitle="Processus" title="Déroulement type" />
        <ol className="max-w-prose list-none space-y-5">
          {process.map((step) => (
            <li key={step} className="flex items-start gap-4 font-body text-body text-markaj-primary">
              <span
                className="mt-2 h-2 w-2 shrink-0 border border-markaj-primary bg-markaj-crepi"
                aria-hidden="true"
              />
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner
        title="Demander un dossier ou une offre"
        description="Transmettez plans, cahier des charges ou planning. Réponse sous 5 jours ouvrés. Visite si le chiffrage en a besoin."
      />
    </>
  );
}
