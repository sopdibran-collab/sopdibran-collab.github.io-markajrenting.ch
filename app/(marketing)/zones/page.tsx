import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { zones } from "@/lib/content/zones";
import { buildBreadcrumbSchema, buildZonesItemListSchema } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "Zones d'intervention en Suisse romande",
  description:
    "Pages cantonales de Markaj Renting SA en Suisse romande : Fribourg, Vaud, Genève, Neuchâtel, Valais, Jura et Jura bernois. Siège à Fribourg.",
  path: "/zones",
});

export default function ZonesPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ label: "Zones d'intervention" }]),
          buildZonesItemListSchema(zones),
        ]}
      />
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Zones d'intervention" }]} />
      </div>

      <Hero
        title="Zones d'intervention en Suisse romande"
        subtitle="Fribourg, Vaud, Genève, Neuchâtel, Valais, Jura et la partie francophone du canton de Berne. Le siège est à Fribourg."
      />

      <Section background="white">
        <div className="max-w-prose">
          <p className="font-body text-body-lg text-markaj-primary/90">
            Le siège est à Fribourg. Les équipes se déplacent dans les cantons de Fribourg, Vaud,
            Genève, Neuchâtel, Valais, Jura et dans le Jura bernois. Lots : plâtrerie, peinture,
            isolation, faux-plafonds, rénovation et façades.
          </p>
        </div>
      </Section>

      <Section background="surface" texture="paint">
        <SectionHeading subtitle="Cantons couverts" title="Où intervenons-nous ?" />
        <div className="grid gap-8 md:grid-cols-2">
          {zones.map((zone) => {
            const href = `/zones/${zone.slug}`;
            const isTeaser = Boolean(zone.hubTeaser);

            return (
              <article key={zone.slug} className="panel-chantier">
                <p className="marque-cote">{zone.canton}</p>
                <h2 className="mt-1 type-card-title text-markaj-primary">
                  <Link href={href} className="hover:text-markaj-primary-light">
                    {zone.name}
                  </Link>
                </h2>
                <p className="mt-3 font-body text-body text-markaj-primary/90">
                  {zone.hubTeaser ?? zone.description}
                </p>
                {!isTeaser && (
                  <>
                    <p className="mt-4 font-body text-body-sm tracking-wide text-markaj-primary/80">
                      {zone.villes.join(" · ")}
                    </p>
                    <h3 className="mt-4 type-card-subtitle text-markaj-primary">
                      Types de chantiers
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {zone.chantiers.map((c) => (
                        <li key={c} className="font-body text-body-sm text-markaj-primary/80">
                          — {c}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <p className="mt-5">
                  <Link
                    href={href}
                    className="font-body text-body-sm font-medium text-markaj-primary underline-offset-4 hover:underline"
                  >
                    Voir la page {zone.shortName} →
                  </Link>
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section background="white">
        <SectionHeading
          subtitle="Services"
          title="Mêmes prestations dans chaque canton"
          intro="Plâtrerie, peinture, faux-plafonds, isolation, rénovation, façades, crépi, lissage et panneaux Schichtex."
        />
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-body text-body">
          <Link href="/services/platrerie" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Plâtrerie</Link>
          <Link href="/services/peinture" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Peinture</Link>
          <Link href="/services/faux-plafonds" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Faux-plafonds</Link>
          <Link href="/services/isolation" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Isolation</Link>
          <Link href="/services/renovation" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Rénovation</Link>
          <Link href="/services/isolation-peripherique" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Isolation périphérique</Link>
          <Link href="/services/crepi-interieur" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Crépi intérieur</Link>
          <Link href="/services/lissage" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Lissage</Link>
          <Link href="/services/schichtex" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Schichtex</Link>
          <Link href="/services/facades" className="inline-flex min-h-11 items-center text-markaj-primary hover:underline">Façades</Link>
        </div>
      </Section>

      <CtaBanner
        title="Un projet dans votre région ?"
        description="Indiquez la commune du chantier. Réponse sous 5 jours ouvrés. Devis après visite."
      />
    </>
  );
}
