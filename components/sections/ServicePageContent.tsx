import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { InlinePart, Service } from "@/lib/content/services";
import { serviceVisuals } from "@/lib/content/service-visuals";
import { SERVICE_TITLE_LOCATION, zones } from "@/lib/content/zones";
import { getGlossaryForService } from "@/lib/seo/glossary";
import { siteConfig } from "@/lib/seo/site-config";
import Image from "next/image";
import Link from "next/link";

interface ServicePageContentProps {
  service: Service;
}

/** Accord article défini + nom de service (la / l' / les). */
function withDefiniteArticle(article: Service["definiteArticle"], noun: string) {
  return article.endsWith("'") ? `${article}${noun}` : `${article} ${noun}`;
}

/** « à la / à l' / aux » + nom. */
function withAPlusArticle(article: Service["definiteArticle"], noun: string) {
  if (article === "les") return `aux ${noun}`;
  if (article === "l'") return `à l'${noun}`;
  if (article === "le") return `au ${noun}`;
  return `à la ${noun}`;
}

/** « de / d' » + nom (élision devant voyelle). */
function withDe(noun: string) {
  return /^[aeiouàâäéèêëîïôöùûühœ]/i.test(noun) ? `d'${noun}` : `de ${noun}`;
}

const inlineLinkClass =
  "underline underline-offset-4 decoration-markaj-primary/40 hover:decoration-markaj-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-markaj-primary";

function RichParagraph({ parts }: { parts: InlinePart[] }) {
  return (
    <p className="mt-4 font-body text-body text-markaj-primary/90">
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <span key={index}>{part}</span>
        ) : part.href.startsWith("http") ? (
          <a key={index} href={part.href} className={inlineLinkClass}>
            {part.label}
          </a>
        ) : (
          <Link key={index} href={part.href} className={inlineLinkClass}>
            {part.label}
          </Link>
        )
      )}
    </p>
  );
}

/**
 * Section rhythm (blanc ↔ sable) before navy CTA:
 * hero white → meta sand → definition white → prestations sand →
 * process white → matériaux sand → zones white →
 * glossaire sand (si présent) → FAQ opposite → liens opposite → CTA navy.
 */
export function ServicePageContent({ service }: ServicePageContentProps) {
  const glossary = getGlossaryForService(service.slug);
  const hasGlossary = glossary.length > 0;
  const label = service.title.charAt(0).toLowerCase() + service.title.slice(1);
  const labelled = withDefiniteArticle(service.definiteArticle, label);
  const aLabelled = withAPlusArticle(service.definiteArticle, label);
  const deLabel = withDe(label);
  const definitionTitle =
    service.definiteArticle === "les"
      ? `Que sont ${labelled} ?`
      : `Qu'est-ce que ${labelled} ?`;

  /*
   * After prestations (sand), each guide alternates white then sand.
   * Without guides, the sequence stays: process white, matériaux sand, zones white.
   */
  const guideCount = service.guides?.length ?? 0;
  const processBackground = guideCount % 2 === 0 ? "white" : "sand";
  const materialsBackground = processBackground === "white" ? "sand" : "white";
  const zonesBackground = materialsBackground === "white" ? "sand" : "white";
  const glossaryBackground = zonesBackground === "white" ? "sand" : "white";
  const faqBackground = hasGlossary
    ? glossaryBackground === "white"
      ? "sand"
      : "white"
    : zonesBackground === "white"
      ? "sand"
      : "white";
  const linksBackground = faqBackground === "white" ? "sand" : "white";

  return (
    <>
      <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />
      </div>

      <Hero
        variant="split"
        title={`${service.title} à ${SERVICE_TITLE_LOCATION}`}
        subtitle={service.intro}
        image={
          serviceVisuals[service.slug]
            ? {
                src: serviceVisuals[service.slug].src,
                alt: serviceVisuals[service.slug].alt,
              }
            : undefined
        }
        primaryCta={{
          label: "Devis gratuit",
          href: `/contact?service=${service.slug}#formulaire`,
        }}
        secondaryCta={{
          label: `Appeler ${siteConfig.contact.phoneDisplay}`,
          href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
        }}
      />

      <Section background="sand" className="py-8 sm:py-10 md:py-12">
        <AnimateIn>
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="marque-cote mb-2">Bénéfice</p>
              <p className="font-body text-body text-markaj-primary/90">{service.benefit}</p>
            </div>
            <div>
              <p className="marque-cote mb-2">Pour qui</p>
              <p className="font-body text-body text-markaj-primary/90">{service.audience.join(", ")}</p>
            </div>
            <div>
              <p className="marque-cote mb-2">Types de projets</p>
              <p className="font-body text-body text-markaj-primary/90">{service.projectTypes.join(" · ")}</p>
            </div>
          </div>
        </AnimateIn>
      </Section>

      <Section background="white">
        <AnimateIn className="max-w-prose">
          <h2 className="type-h2 text-markaj-primary">
            {definitionTitle}
          </h2>
          <p className="mt-4 font-body text-body-lg text-markaj-primary/90">
            {service.definition}
          </p>
        </AnimateIn>
        {service.gallery && service.gallery.length > 0 && (
          <div className="mt-10">
            <p className="marque-cote mb-4">Photos de nos chantiers</p>
            <ul className="grid list-none grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {service.gallery.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="aspect-[4/5] h-auto w-full bg-markaj-crepi-light object-cover"
                    />
                    <figcaption className="mt-2 font-body text-caption text-markaj-primary/80">
                      {photo.legend}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {service.offerings.length > 0 && (
        <Section background="sand">
          <AnimateIn className="mb-10 max-w-prose">
            <p className="marque-cote mb-3">Prestations</p>
            <p className="font-body text-body-lg text-markaj-primary">
              {service.offeringsIntro ??
                (service.slug === "renovation"
                  ? "Plâtrerie, peinture, isolation et faux-plafonds. Le détail de chaque métier est sur sa page."
                  : `Détail de nos prestations ${deLabel}, pour particuliers, régies et architectes.`)}
            </p>
          </AnimateIn>
          <div
            className={
              service.offerings.length === 3
                ? "grid gap-10 lg:grid-cols-3 sm:gap-x-8 sm:gap-y-12"
                : "grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12"
            }
          >
            {service.offerings.map((offering, index) => (
              <AnimateIn key={offering.title} delay={index * 50}>
                <article>
                  <h2 className="type-card-title text-markaj-primary">
                    {offering.title}
                  </h2>
                  <p className="mt-3 font-body text-body text-markaj-primary/90">
                    {offering.description}
                  </p>
                  {offering.href && (
                    <Link
                      href={offering.href}
                      className="btn-niveau mt-4 inline-flex"
                    >
                      {offering.linkLabel ?? "En savoir plus"}
                    </Link>
                  )}
                </article>
              </AnimateIn>
            ))}
          </div>
          {service.offeringsNote && (
            <div className="mt-10 max-w-prose">
              <RichParagraph parts={service.offeringsNote} />
            </div>
          )}
        </Section>
      )}

      {service.guides?.map((guide, index) => (
        <Section
          key={guide.title}
          background={index % 2 === 0 ? "white" : "sand"}
        >
          <AnimateIn className="max-w-prose">
            <h2 className="type-h2 text-markaj-primary">{guide.title}</h2>
            {guide.paragraphs.map((paragraph, paragraphIndex) => (
              <RichParagraph key={paragraphIndex} parts={paragraph} />
            ))}
          </AnimateIn>
        </Section>
      ))}

      <Section background={processBackground}>
        <AnimateIn>
          <SectionHeading
            subtitle="Processus"
            title="Comment se déroule un chantier ?"
          />
        </AnimateIn>
        <ol className="grid list-none gap-8 sm:grid-cols-2">
          {service.process.map((step) => (
            <li key={step.title} className="border-t-2 border-markaj-primary/20 pt-5">
              <span
                className="mb-3 block h-2 w-2 border border-markaj-primary bg-markaj-crepi"
                aria-hidden="true"
              />
              <h3 className="type-h3 text-markaj-primary">{step.title}</h3>
              <p className="mt-2 font-body text-body-sm text-markaj-primary">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section background={materialsBackground}>
        <AnimateIn>
          <SectionHeading
            subtitle="Matériaux & normes"
            title="Quels matériaux et normes appliquons-nous ?"
          />
        </AnimateIn>
        <ul className="grid max-w-2xl gap-3">
          {service.materials.map((material, index) => (
            <AnimateIn key={material} delay={index * 40}>
              <li className="flex items-start gap-3 font-body text-body text-markaj-primary/90">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-markaj-primary" />
                {material}
              </li>
            </AnimateIn>
          ))}
        </ul>
      </Section>

      <Section background={zonesBackground}>
        <AnimateIn>
          <SectionHeading
            subtitle="Zones desservies"
            title={`${service.title} près de chez vous`}
            intro="Siège à Fribourg, interventions dans toute la Suisse romande. Choisissez votre canton pour le détail des communes."
          />
        </AnimateIn>
        <div className="flex flex-wrap gap-3">
          {zones.map((zone) => (
            <Link
              key={zone.slug}
              href={`/zones/${zone.slug}`}
              className="inline-flex min-h-11 items-center border border-markaj-primary/20 bg-markaj-crepi-light px-4 font-body text-body-sm font-medium text-markaj-primary transition-colors hover:border-markaj-primary/50"
            >
              {label} {zone.shortName}
            </Link>
          ))}
        </div>
        <p className="mt-6 max-w-prose font-body text-body-sm text-markaj-primary/80">
          Couverture :{" "}
          {zones.map((z) => z.villes[0]).join(", ")}
          {" — "}
          <Link href="/zones" className={inlineLinkClass}>
            toutes les zones d&apos;intervention
          </Link>
          .
        </p>
      </Section>

      {hasGlossary && (
        <Section background={glossaryBackground}>
          <AnimateIn>
            <SectionHeading
              subtitle="Glossaire"
              title={`Quels termes techniques liés ${aLabelled} ?`}
            />
          </AnimateIn>
          <dl className="grid max-w-2xl gap-6">
            {glossary.map((term, index) => (
              <AnimateIn key={term.name} delay={index * 50}>
                <div>
                  <dt className="font-heading text-heading-4 text-markaj-primary">{term.name}</dt>
                  <dd className="mt-2 font-body text-body text-markaj-primary/90">{term.description}</dd>
                </div>
              </AnimateIn>
            ))}
          </dl>
        </Section>
      )}

      <FaqSection
        title={`Questions fréquentes sur ${labelled}`}
        items={service.faq}
        background={faqBackground}
      />

      <Section background={linksBackground}>
        <SectionHeading
          subtitle="Liens utiles"
          title="Découvrir aussi"
        />
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-body text-body">
          <Link href="/" className="inline-flex min-h-11 items-center text-markaj-primary underline-offset-4 hover:underline">Accueil</Link>
          <Link href="/services" className="inline-flex min-h-11 items-center text-markaj-primary underline-offset-4 hover:underline">Tous les services</Link>
          <Link href="/zones" className="inline-flex min-h-11 items-center text-markaj-primary underline-offset-4 hover:underline">Zones d&apos;intervention</Link>
          <Link href="/faq" className="inline-flex min-h-11 items-center text-markaj-primary underline-offset-4 hover:underline">FAQ générale</Link>
          <Link
            href={`/contact?service=${service.slug}#formulaire`}
            className="inline-flex min-h-11 items-center text-markaj-primary underline-offset-4 hover:underline"
          >
            Contact & devis
          </Link>
          {service.relatedLinks?.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-markaj-primary underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </Section>

      <CtaBanner
        title={`Un projet ${deLabel} ?`}
        description={
          service.ctaDescription ??
          "Décrivez votre chantier : devis gratuit, réponse sous 5 jours ouvrés. Siège à Fribourg, interventions en Suisse romande."
        }
        /* Même préremplissage que le hero et « Contact & devis ». */
        primaryHref={service.ctaHref ?? `/contact?service=${service.slug}`}
      />
    </>
  );
}
