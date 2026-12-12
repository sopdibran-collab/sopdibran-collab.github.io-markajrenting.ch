import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const audiences = [
  {
    title: "Particuliers",
    description: "Peinture, lissage, cloisons ou façade. Devis après visite.",
  },
  {
    title: "Régies & gérances",
    description:
      "Lots locatifs et parties communes. Le planning est calé pour limiter la gêne aux occupants.",
  },
  {
    title: "Architectes",
    description: "Exécution du cahier des charges. Niveau Q3 ou Q4 indiqué au devis.",
  },
  {
    title: "Entreprises",
    description: "Bureaux et commerces. Équipe de 20 personnes, siège à Fribourg.",
  },
];

export function AudienceStrip() {
  return (
    <Section background="sand">
      <SectionHeading
        subtitle="Pour qui"
        title="Particuliers, régies, architectes, entreprises"
        intro="Le devis liste les postes. Le planning est fixé après la visite."
        className="mb-6 sm:mb-8"
      />
      <ul className="divide-y divide-markaj-primary/15 border-y border-markaj-primary/15">
        {audiences.map((item) => (
          <li key={item.title} className="py-4 sm:py-5">
            <h3 className="type-h3 text-markaj-primary">{item.title}</h3>
            <p className="mt-1.5 max-w-prose font-body text-body-sm text-markaj-primary">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
