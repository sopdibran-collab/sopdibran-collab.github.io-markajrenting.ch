import { AnimateIn } from "@/components/ui/AnimateIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Prise de contact",
    description:
      "Téléphone 079 430 18 13, e-mail info@markajrenting.ch, ou le formulaire. Réponse sous 5 jours ouvrés.",
  },
  {
    title: "Visite et devis",
    description:
      "Visite quand le chiffrage en a besoin. Devis gratuit, par postes.",
  },
  {
    title: "Exécution",
    description:
      "Le planning est celui accepté au devis. Les lots posés sont ceux qui y figurent : plâtrerie, peinture, faux-plafonds, isolation, façades.",
  },
  {
    title: "Réception",
    description:
      "Contrôle des finitions, nettoyage, réception. La durée de garantie est écrite au devis.",
  },
];

export function MethodSteps() {
  return (
    <Section background="white" texture="paint">
      <AnimateIn>
        <SectionHeading
          subtitle="Notre méthode"
          title="De la demande de devis à la réception du chantier"
          intro="Contact, visite, travaux, réception."
        />
      </AnimateIn>
      <ol className="grid list-none gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((item, index) => (
          <li key={item.title}>
            <AnimateIn delay={index * 60}>
              <div className="h-full border-t-2 border-markaj-primary/20 pt-5">
                <span
                  className="mb-3 block h-2 w-2 border border-markaj-primary bg-markaj-crepi"
                  aria-hidden="true"
                />
                <h3 className="type-h3 text-markaj-primary">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-body-sm text-markaj-primary">
                  {item.description}
                </p>
              </div>
            </AnimateIn>
          </li>
        ))}
      </ol>
    </Section>
  );
}
