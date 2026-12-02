/** Boutique physique : coordonnées et horaires définis ici, pour qu'un déploiement n'affiche jamais d'anciennes valeurs issues de l'environnement. */
export const SHOP = {
  name: "Marché de Yama",
  address: "22 rue de Paris, 94220 Charenton-le-Pont",
  phone: "+33 7 46 23 56 17",
  hours: ["Lundi - Samedi : 10h - 20h", "Vendredi : 10h - 12h | 14h - 20h", "Dimanche : fermé"],
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("22 rue de Paris, 94220 Charenton-le-Pont")}`,
} as const;
