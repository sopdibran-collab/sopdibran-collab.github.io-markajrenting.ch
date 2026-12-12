import type { FaqItem } from "./services";

/** Dernière modification de la FAQ générale (YYYY-MM-DD). Repli du lastmod. */
export const faqUpdated = "2026-08-11";

export const generalFaq: FaqItem[] = [
  {
    question: "Comment obtenir un devis ?",
    answer:
      "Contactez-nous par téléphone au 079 430 18 13, par e-mail à info@markajrenting.ch ou via le formulaire de contact. Nous planifions une visite sur site pour établir un devis détaillé et gratuit.",
  },
  {
    question: "Quels sont vos délais d'intervention ?",
    answer:
      "Les délais varient selon la saison et la charge de travail. En général, un devis est établi sous 5 jours ouvrables et le début des travaux planifié dans les 2 à 6 semaines suivant l'acceptation du devis.",
  },
  {
    question: "Dans quelles zones intervenez-vous ?",
    answer:
      "Nous intervenons dans toute la Suisse romande : cantons de Fribourg (Fribourg, Romont, Bulle), Vaud, Genève, Neuchâtel, Valais, Jura, ainsi que dans la partie francophone du canton de Berne. Notre siège se trouve à Fribourg.",
  },
  {
    question: "Êtes-vous assurés ?",
    answer:
      "Le nom de l'assureur et les montants de couverture ne sont pas publiés sur ce site. Demandez-les avec le devis.",
  },
  {
    question: "Respectez-vous les normes suisses (SIA) ?",
    answer:
      "Quand le devis ou le cahier des charges fixe un niveau, les joints et enduits suivent les niveaux Q1 à Q4 de la norme SIA 242. Si le dossier prévoit une exigence acoustique, elle se réfère à la SIA 181 : le calcul reste au planificateur.",
  },
  {
    question: "Proposez-vous une garantie sur les travaux ?",
    answer:
      "Oui. Nous appliquons les garanties légales suisses sur nos prestations. La durée varie selon le type de travaux et est précisée dans le devis et le contrat.",
  },
  {
    question: "Pouvez-vous coordonner plusieurs corps de métier ?",
    answer:
      "Nous posons notre lot (plâtrerie, peinture, plafonds, isolation) et nous calons le planning avec l'électricien, le sanitaire et le chauffage quand ils sont déjà mandatés. Nous ne remplaçons pas une entreprise générale.",
  },
  {
    question: "Quels matériaux utilisez-vous ?",
    answer:
      "Selon le chantier : plaques et enduits Knauf, produits Sika, isolants Isover. Une autre marque est posée si le devis ou le cahier des charges la nomme.",
  },
];
