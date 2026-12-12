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
  title: "Finitions Q1 à Q4, acoustique, isolation",
  description:
    "Niveaux Q1 à Q4 (SIA 242) selon le devis, acoustique SIA 181 si le dossier la prévoit, isolant posé selon le bureau d'études. Siège à Fribourg.",
  path: "/qualite-normes",
});

const normes = [
  {
    title: "Finitions Q1 à Q4",
    description:
      "Les joints et enduits de plâtrerie suivent le niveau Q1, Q2, Q3 ou Q4 écrit au devis. Ces niveaux sont ceux de la norme SIA 242.",
  },
  {
    title: "SIA 181, si le dossier la prévoit",
    description:
      "Cloisons, doublages et faux-plafonds : désolidarisation et joints quand le dossier acoustique les demande. Le calcul reste au planificateur ou à l'acousticien. La norme citée est la SIA 181, protection contre le bruit dans le bâtiment.",
  },
  {
    title: "Isolation",
    description:
      "L'épaisseur d'isolant suit le dossier (MoPEC, CECB ou Minergie). La pose comprend la continuité de l'isolant et le pare-vapeur quand le détail le prévoit.",
  },
  {
    title: "Sécurité sur chantier",
    description: "Protections collectives, équipements individuels, signalisation, chantier tenu propre.",
  },
  {
    title: "Contrôle avant réception",
    description:
      "En cours de travaux et à la fin : finitions, raccords, planéité, comparaison avec le cahier des charges.",
  },
];

export default function QualiteNormesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ label: "Qualité & normes" }])} />
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Qualité & normes" }]} />
      </div>

      <Hero
        title="Finitions, acoustique et contrôle de chantier"
        subtitle="Le niveau de plâtrerie est celui du devis (Q1 à Q4, norme SIA 242). L'acoustique SIA 181 et l'épaisseur d'isolant ne sont posées que si le dossier les prévoit."
      />

      <Section background="white">
        <div className="max-w-prose">
          <p className="font-body text-body-lg text-markaj-primary">
            Le niveau de finition des plaques de plâtre se choisit selon la peinture et la lumière
            de la pièce. Il est écrit au devis. Le calcul acoustique et l&apos;épaisseur d&apos;isolant
            viennent du dossier du projet, pas d&apos;un barème interne.
          </p>
        </div>
      </Section>

      <Section background="surface" texture="paint">
        <SectionHeading subtitle="Normes" title="Quelles normes suivons-nous ?" />
        <div className="grid gap-8 md:grid-cols-2">
          {normes.map((norme) => (
            <div key={norme.title} className="border-l-2 border-markaj-primary/20 pl-6">
              <h2 className="type-card-title text-markaj-primary">{norme.title}</h2>
              <p className="mt-2 font-body text-body text-markaj-primary">{norme.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="white">
        <SectionHeading
          subtitle="Gestion de chantier"
          title="Ce qui est vérifié sur le chantier"
        />
        <ul className="max-w-prose space-y-4">
          <li className="flex items-start gap-3 font-body text-body text-markaj-primary">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-markaj-primary" />
            Devis détaillé par postes de travaux, aligné sur le cahier des charges
          </li>
          <li className="flex items-start gap-3 font-body text-body text-markaj-primary">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-markaj-primary" />
            Matériaux nommés au devis, posés selon la fiche technique du fabricant
          </li>
          <li className="flex items-start gap-3 font-body text-body text-markaj-primary">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-markaj-primary" />
            Suivi par un chef d&apos;équipe
          </li>
          <li className="flex items-start gap-3 font-body text-body text-markaj-primary">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-markaj-primary" />
            Visite de réception avec le client et traitement des réserves
          </li>
        </ul>
      </Section>

      <Section background="surface">
        <SectionHeading
          subtitle="Guides"
          title="Pour aller plus loin"
          intro="Deux guides sur l'isolation, et la page destinée aux architectes et aux régies."
        />
        <ul className="max-w-prose space-y-3 font-body text-body text-markaj-primary">
          <li>
            <Link
              href="/blog/isolation-thermique-vs-phonique"
              className="text-markaj-primary underline-offset-4 hover:underline"
            >
              Isolation thermique ou phonique : quel isolant pour quel problème ?
            </Link>
          </li>
          <li>
            <Link
              href="/blog/choisir-isolant-selon-paroi"
              className="text-markaj-primary underline-offset-4 hover:underline"
            >
              Choisir un isolant selon la paroi (laine, fibre de bois, XPS)
            </Link>
          </li>
          <li>
            <Link
              href="/professionnels"
              className="text-markaj-primary underline-offset-4 hover:underline"
            >
              Espace professionnels — promoteurs, architectes, DT
            </Link>
          </li>
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
