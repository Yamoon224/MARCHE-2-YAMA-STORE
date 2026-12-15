/** Boutique physique : coordonnées et horaires définis ici, pour qu'un déploiement n'affiche jamais d'anciennes valeurs issues de l'environnement. */
export const SHOP = {
  name: "Marché de Yama",
  address: "22 rue de Paris, 94220 Charenton-le-Pont",
  phone: "+33 7 46 23 56 17",
  hours: ["Lundi - Samedi : 10h - 20h", "Vendredi : 10h - 12h | 14h - 20h", "Dimanche : fermé"],
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("22 rue de Paris, 94220 Charenton-le-Pont")}`,
} as const;

/**
 * Informations légales obligatoires (LCEN, art. 6 III). Laisser une valeur vide affiche "[à compléter]"
 * sur le site : à renseigner avant publication, depuis l'extrait Kbis et le contrat d'hébergement.
 */
export const LEGAL = {
  /** Raison sociale exacte, telle qu'au Kbis. */
  companyName: "",
  /** Forme juridique (SAS, SARL, EI...). */
  legalForm: "",
  /** Capital social (sociétés uniquement, ex. "5 000 €"). Laisser vide pour une entreprise individuelle. */
  shareCapital: "",
  /** Adresse du siège social, telle qu'au registre (peut différer de la boutique). */
  registeredAddress: "",
  siret: "",
  /** RCS ou RNE (ex. "RCS Créteil"). */
  registry: "",
  /** N° de TVA intracommunautaire, si assujetti. */
  vatNumber: "",
  /** Nom et prénom du directeur de la publication. */
  publicationDirector: "",
  host: {
    name: "Hostinger International Ltd",
    /** À confirmer auprès de Hostinger (contrat) avant publication. */
    address: "61 Lordou Vironos Str., 6023 Larnaca, Chypre",
    /** Numéro d'immatriculation de l'entité, à confirmer auprès de Hostinger. */
    registration: "",
    website: "https://www.hostinger.fr",
  },
} as const;
