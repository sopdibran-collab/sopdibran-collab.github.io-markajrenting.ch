export interface DefinedTerm {
  name: string;
  description: string;
}

export const serviceGlossary: Record<string, DefinedTerm[]> = {
  platrerie: [
    {
      name: "BA13",
      description:
        "Plaque de plâtre standard de 13 mm d'épaisseur, utilisée pour les cloisons, doublages et habillages muraux en Suisse.",
    },
    {
      name: "Finition Q3",
      description:
        "Niveau de finition plâtrerie standard pour logements, adapté aux peintures mates et papiers peints fins selon les normes SIA.",
    },
    {
      name: "Finition Q4",
      description:
        "Enduit sur toute la surface, de plus de 1 mm (SIA 242:2012, annexe B). Pour des peintures jusqu'à brillance moyenne. La lumière rasante est atténuée, pas supprimée.",
    },
    {
      name: "Finition Q2",
      description:
        "Joints remplis et arasés. Ce niveau suffit sous un revêtement à relief. Pour une peinture mate ou satinée, on demande plutôt une finition Q3 ou Q4.",
    },
  ],
  peinture: [
    {
      name: "Primaire d'accrochage",
      description:
        "Couche de préparation appliquée sur le support avant la peinture de finition pour assurer l'adhérence et l'uniformité.",
    },
    {
      name: "Peinture siloxane",
      description:
        "Peinture de façade hydrophobe à base de siloxane, résistante aux intempéries et adaptée aux supports minéraux.",
    },
    {
      name: "Peinture silicate",
      description:
        "Peinture minérale qui se lie à un support minéral. Elle laisse passer la vapeur d'eau. Le choix dépend de l'enduit déjà en place.",
    },
  ],
  "faux-plafonds": [
    {
      name: "Dalles acoustiques",
      description:
        "Éléments de faux-plafond conçus pour absorber les ondes sonores et améliorer le confort acoustique des espaces.",
    },
    {
      name: "Plaque perforée",
      description:
        "Plaque de plâtre perforée permettant l'absorption acoustique, souvent combinée à un matelas isolant.",
    },
  ],
  isolation: [
    {
      name: "Isolation périphérique",
      description:
        "En Suisse, isolation thermique extérieure crépie des façades (ITEC, norme SIA 243) : l'isolant est fixé sur le mur extérieur, puis recouvert d'un crépi. À distinguer du doublage isolant intérieur, posé du côté de la pièce.",
    },
    {
      name: "Pare-vapeur",
      description:
        "Membrane posée côté chaud de l'isolant pour empêcher la condensation de vapeur d'eau dans la paroi.",
    },
    {
      name: "Pont thermique",
      description:
        "Zone de la paroi où la chaleur s'échappe plus facilement, souvent aux angles et autour des ouvertures.",
    },
    {
      name: "Doublage isolant intérieur",
      description:
        "Isolation posée du côté de la pièce : ossature, isolant, pare-vapeur si le système le prévoit, puis plaque de plâtre. À distinguer de l'isolation périphérique, posée à l'extérieur.",
    },
  ],
  renovation: [
    {
      name: "Second œuvre",
      description:
        "Ensemble des travaux de finition intérieure : plâtrerie, peinture, isolation, faux-plafonds, après le gros œuvre.",
    },
  ],
  facades: [
    {
      name: "Crépi",
      description:
        "Enduit décoratif et protecteur appliqué en couche sur les façades pour l'étanchéité et l'esthétique.",
    },
    {
      name: "Ravalement",
      description:
        "Travaux de rénovation de façade comprenant réparation, enduit et peinture pour remettre en état l'enveloppe extérieure.",
    },
    {
      name: "Enduit",
      description:
        "Couche de mortier appliquée sur un mur, en une ou plusieurs passes. Le crépi est l'enduit de finition, celui qui donne le grain visible.",
    },
  ],
};

export function getGlossaryForService(slug: string): DefinedTerm[] {
  return serviceGlossary[slug] ?? [];
}
