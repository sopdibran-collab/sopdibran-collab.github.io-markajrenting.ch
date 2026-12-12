export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Dernière modification du contenu (YYYY-MM-DD). Repli du lastmod. */
  updated: string;
  readTime: string;
  category: string;
  content: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "isolation-thermique-vs-phonique",
    updated: "2026-10-08",
    title: "Isolation thermique ou phonique : que choisir ?",
    excerpt:
      "Froid près des murs ou voisins bruyants : ce ne sont pas les mêmes travaux. Repères pour un devis en Suisse romande.",
    date: "2026-08-13",
    readTime: "8 min",
    category: "Guide",
    content: [
      {
        type: "p",
        text: "En résumé : un isolant qui limite les pertes de chaleur n’est pas automatiquement le meilleur contre le bruit, et l’inverse est vrai. En Suisse, le thermique s’appuie notamment sur les valeurs U / exigences énergétiques (MoPEC, CECB, référentiels Minergie), tandis que l’acoustique intérieure est encadrée par la norme SIA 181 — Protection contre le bruit dans le bâtiment.",
      },
      {
        type: "h2",
        text: "Deux problèmes, deux logiques",
      },
      {
        type: "p",
        text: "L’isolation thermique vise à réduire le flux de chaleur à travers une paroi. On raisonne en conductivité (lambda λ), résistance R et coefficient U de l’élément. Plus U est bas, moins la paroi laisse passer la chaleur. Les bases techniques sont rappelées par les services énergie cantonaux (ex. documentation du canton du Valais) et les exigences de planification (SIA 380/1, MoPEC).",
      },
      {
        type: "p",
        text: "L’isolation phonique vise à limiter la transmission du bruit entre locaux ou depuis l’extérieur. La SIA 181 distingue notamment les bruits aériens, les bruits d’impact et ceux des installations techniques, avec des exigences minimales et des exigences accrues (souvent pertinentes en PPE / confort supérieur). L’État de Vaud rappelle que cette norme s’applique aux constructions nouvelles et aux transformations significatives du point de vue acoustique.",
      },
      {
        type: "h2",
        text: "Cas 1 — « On a froid près des murs » (thermique dominant)",
      },
      {
        type: "ul",
        items: [
          "Priorité : continuité de l’enveloppe, épaisseur / lambda adaptés à la valeur U cible, traitement des ponts thermiques.",
          "Matériaux fréquents en doublage intérieur : laines minérales, panneaux fibre de bois, selon humidité et place disponible.",
          "Attention : isoler sans gérer l’étanchéité à l’air et la vapeur d’eau peut créer condensation et moisissures.",
        ],
      },
      {
        type: "h2",
        text: "Cas 2 — « On entend les voisins parler / la télé » (bruits aériens)",
      },
      {
        type: "ul",
        items: [
          "Priorité : principe masse–ressort–masse (cloison ou doublage désolidarisé), masse des plaques, remplissage absorbant, joints périphériques soignés.",
          "Une simple plaque BA13 collée au mur sans désolidarisation apporte souvent peu de gain acoustique.",
          "Le niveau SIA 181, minimum ou accru, se choisit selon l'usage du local. L'épaisseur d'isolant ne le garantit pas à elle seule.",
        ],
      },
      {
        type: "h2",
        text: "Cas 3 — « On entend les pas du dessus » (bruits d’impact)",
      },
      {
        type: "p",
        text: "Les bruits de pas se traitent d'abord au sol de l'étage d'où ils viennent : sous-couche, chape. Un faux-plafond sur suspentes antivibratiles peut atténuer le bruit, avec une perte de hauteur. Le gain reste en général plus faible qu'un traitement du sol. En PPE, le lot sol et le lot plafond doivent être coordonnés.",
      },
      {
        type: "h2",
        text: "Cas 4 — « On veut les deux » (confort global)",
      },
      {
        type: "p",
        text: "C'est le cas le plus fréquent en rénovation romande. Le devis sépare deux lignes : la performance thermique (valeur U, enveloppe) et la performance acoustique (détail SIA 181). Une laine minérale dense sur ossature désolidarisée peut servir aux deux. L'épaisseur et la pose ne sont pas les mêmes pour les deux critères.",
      },
      {
        type: "h2",
        text: "Ce que l'entreprise pose",
      },
      {
        type: "p",
        text: "Nous posons les doublages, les cloisons et les faux-plafonds, puis la peinture si elle est au devis. Le niveau Q3 ou Q4 est celui du cahier des charges. Pour un dossier Minergie ou SIA 181, le calcul reste au planificateur ou à l'acousticien. Nous posons les raccords, les joints et la continuité d'isolant prévus.",
      },
      {
        type: "p",
        text: "Sources : norme SIA 181 ; pages cantonales sur l'isolation acoustique (par exemple l'État de Vaud) ; bases thermiques cantonales ; standards Minergie pour la rénovation d'enveloppe. Pour un devis : visite à Fribourg ou en Suisse romande, après avoir distingué froid, bruit aérien et bruits de pas.",
      },
    ],
  },
  {
    slug: "choisir-isolant-selon-paroi",
    updated: "2026-10-08",
    title: "Laine minérale, fibre de bois ou XPS : quel isolant ?",
    excerpt:
      "Pas d'isolant « meilleur » en absolu : humidité, feu, confort d'été et résistance mécanique changent le choix. Comparatif pour les cas suisses.",
    date: "2026-08-13",
    readTime: "9 min",
    category: "Guide",
    content: [
      {
        type: "p",
        text: "En résumé : on choisit un isolant pour une paroi et un usage, pas pour une marque. Les guides énergie suisses jugent la performance par le lambda (λ), l'épaisseur et la valeur U, et tiennent compte de l'humidité, du feu, de l'acoustique et du confort d'été.",
      },
      {
        type: "h2",
        text: "Ce qui change le choix",
      },
      {
        type: "ul",
        items: [
          "Conductivité thermique λ : plus elle est basse, moins il faut d’épaisseur pour une même résistance R.",
          "Humidité / compression : zones en contact avec le sol ou soumises à l’eau → matériaux adaptés (souvent XPS ou solutions spécifiques).",
          "Feu : exigences selon type de bâtiment et lot ; les laines minérales sont souvent privilégiées pour leur comportement au feu.",
          "Confort d’été / déphasage : toitures et combles — les isolants plus denses (ex. fibre de bois) sont souvent discutés pour le confort estival.",
          "Acoustique : densité et mise en œuvre (désolidarisation) pèsent autant que le lambda.",
        ],
      },
      {
        type: "h2",
        text: "Laine minérale (verre / roche)",
      },
      {
        type: "p",
        text: "Très utilisée en Suisse pour doublages, cloisons, combles et faux-plafonds. Bon rapport performance / coût, bonne contribution acoustique en remplissage d’ossature, comportement au feu favorable selon produits. Moins adaptée seule aux zones très humides ou à forte compression. Ordres de grandeur λ courants pour isolants standard : autour de 0,030–0,040 W/(m·K) selon produit (fiches fabricant).",
      },
      {
        type: "h2",
        text: "Fibre de bois",
      },
      {
        type: "p",
        text: "Isolant biosourcé souvent retenu pour toitures, façades bois ou projets cherchant un meilleur confort d’été et une régulation hygrique. λ typiquement un peu plus élevé que les meilleurs synthétiques : l’épaisseur doit être dimensionnée pour la valeur U cible. Pertinent quand le cahier des charges privilégie le biosourcé ou le confort estival — pas automatiquement « mieux » qu’une laine minérale sur un doublage intérieur standard.",
      },
      {
        type: "h2",
        text: "XPS (polystyrène extrudé)",
      },
      {
        type: "p",
        text: "Résistance à la compression et à l’humidité : usage typique en soubassements, sous dalle, zones en contact avec le sol ou toitures inversées. Moins pertinent comme remplissage acoustique de cloison intérieure. Le choix se justifie par la contrainte mécanique / humidité, pas par un effet marketing.",
      },
      {
        type: "h2",
        text: "Tableau de décision rapide",
      },
      {
        type: "ul",
        items: [
          "Doublage mur intérieur / cloison + confort acoustique → souvent laine minérale + détail désolidarisé.",
          "Toiture / combles avec enjeu confort d’été → fibre de bois (ou combinaison) à étudier avec le planificateur.",
          "Soubassement / sol humide / compression → XPS ou système prévu au dossier technique.",
          "Objectif Minergie / CECB → dimensionner U selon modèle ou justificatif ; le matériau suit la cible, pas l’inverse.",
        ],
      },
      {
        type: "h2",
        text: "Rénovation d’enveloppe : séquencer correctement",
      },
      {
        type: "p",
        text: "Minergie rappelle qu’une enveloppe isolée et étanche à l’air limite les déperditions et les dégâts liés à l’humidité. Dans la pratique, isoler les murs sans cohérence avec fenêtres et ventilation peut déplacer le point froid et favoriser la condensation. Pour une rénovation labellisable, les modèles Minergie et le CECB fournissent le cadre ; l’entreprise de finition exécute ensuite les lots isolation / plâtrerie / peinture dans ce cadre.",
      },
      {
        type: "h2",
        text: "Notre rôle sur chantier",
      },
      {
        type: "p",
        text: "Markaj Renting SA met en œuvre les systèmes retenus au devis ou au cahier des charges : ossatures, isolants, plaques, finitions. Nous ne substituons pas un acousticien ou un énergéticien : nous sécurisons la pose (continuité, joints, supports) pour que les performances prévues sur le papier tiennent sur le chantier. Demandez un devis détaillé par paroi — Fribourg et Suisse romande.",
      },
      {
        type: "p",
        text: "Références utiles : documentation énergie cantonale (bases λ / U) ; Minergie — rénovation ; Programme Bâtiments / aides cantonales (à vérifier avant travaux) ; fiches techniques fabricants pour les valeurs exactes du produit posé.",
      },
    ],
  },
  {
    slug: "choisir-finition-platrerie-q3-q4",
    updated: "2026-10-08",
    title: "Finition Q3 ou Q4 en plâtrerie : que choisir ?",
    excerpt:
      "Q3 ou Q4 ? La différence entre ces niveaux de finition en plâtrerie, et lequel choisir selon la lumière, la peinture et l'usage de la pièce.",
    date: "2026-06-15",
    readTime: "5 min",
    category: "Guide",
    content: [
      {
        type: "p",
        text: "Le niveau de finition des plaques de plâtre se choisit avant la peinture. En Suisse, les niveaux Q1 à Q4 sont décrits dans la norme SIA 242.",
      },
      {
        type: "p",
        text: "La finition Q3 est le standard le plus courant pour les logements. Elle convient aux peintures mates, aux papiers peints fins et aux enduits décoratifs légèrement texturés. Les joints sont poncés et les imperfections visibles à 1 mètre sous éclairage normal sont acceptables.",
      },
      {
        type: "p",
        text: "En Q4, toute la surface reçoit un enduit de plus de 1 mm. C'est le niveau prévu pour des peintures jusqu'à brillance moyenne. Les effets de la lumière rasante sont réduits. Ils ne disparaissent pas. La description figure dans la norme SIA 242:2012, annexe B (informative).",
      },
      {
        type: "p",
        text: "Le niveau se choisit selon la peinture et la lumière de la pièce. Une peinture mate en salon ou en chambre se contente en général d'une Q3. Une peinture plus brillante, ou une pièce très éclairée en lumière rasante, demande souvent une Q4. Le surcoût se chiffre au devis, après la visite.",
      },
      {
        type: "p",
        text: "Markaj Renting SA écrit le niveau retenu sur le devis. La visite sert à voir la lumière de la pièce et l'état du support.",
      },
    ],
  },
  {
    slug: "isolation-peripherique-avantages",
    updated: "2026-10-08",
    title: "Doublage isolant intérieur : quand l'envisager ?",
    excerpt:
      "Isoler par l'intérieur : doublage sur ossature, pare-vapeur, perte de surface, ponts thermiques, et différence avec l'isolation périphérique extérieure.",
    date: "2026-05-28",
    readTime: "6 min",
    category: "Guide",
    content: [
      {
        type: "p",
        text: "Le doublage isolant intérieur consiste à isoler, du côté de la pièce, les parois qui donnent sur l'extérieur : murs, plafonds bas, planchers sur vide sanitaire. On crée ainsi une enveloppe thermique autour du volume chauffé sans modifier la façade.",
      },
      {
        type: "p",
        text: "On l'envisage surtout dans un bâtiment existant, lorsque la façade doit rester en l'état. Le confort près des murs froids s'améliore, à condition de traiter les ponts thermiques aux angles et autour des fenêtres.",
      },
      {
        type: "p",
        text: "En Suisse, ce doublage ne s'appelle pas isolation périphérique. L'isolation périphérique désigne l'isolation thermique extérieure crépie des façades (ITEC, norme SIA 243) : l'isolant est fixé sur la face extérieure du mur, puis recouvert d'un crépi.",
      },
      {
        type: "p",
        text: "La mise en œuvre d'un doublage comprend en général la pose d'une ossature, l'insertion de laine minérale ou de panneaux isolants, un pare-vapeur si nécessaire et l'habillage en plaques BA13 prêtes à peindre.",
      },
      {
        type: "p",
        text: "La perte de surface se compte souvent autour de 10 à 15 cm par mur, selon l'ossature et l'isolant. Markaj Renting SA pose le doublage, puis les plaques. La peinture suit si elle est au devis.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogSlugs = blogPosts.map((p) => p.slug);
