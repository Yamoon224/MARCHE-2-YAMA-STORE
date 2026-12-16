/** Boutique physique : coordonnées et horaires définis ici, pour qu'un déploiement n'affiche jamais d'anciennes valeurs issues de l'environnement. */
export const SHOP = {
  name: "Marché de Yama",
  address: "22 rue de Paris, 94220 Charenton-le-Pont",
  phone: "+33 7 46 23 56 17",
  hours: ["Lundi - Samedi : 10h - 20h", "Vendredi : 10h - 12h | 14h - 20h", "Dimanche : fermé"],
  /** La livraison à domicile n'est pas encore ouverte : seul le retrait gratuit en magasin est proposé. */
  deliveryAvailable: false,
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("22 rue de Paris, 94220 Charenton-le-Pont")}`,
} as const;

/** Informations légales (mentions légales et CGV). */
export const LEGAL = {
  /** Société exploitant le site et la boutique ; « Marché de Yama » est le nom (enseigne) du magasin. */
  company: "IDS Global Services",
  siren: "995 082 427",
  siret: "995 082 427 00015",
  site: "marche2yama.com",
  contactEmail: "contact@marche2yama.com",
  returnEmail: "retour@marche2yama.com",
  host: {
    name: "Hostinger International Limited",
    address: "61 Lordou Vironos str., 6023 Larnaca, Chypre",
    email: "compliance@hostinger.com",
  },
} as const;
