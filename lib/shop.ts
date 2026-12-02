const DEFAULT_PHONE = "+33 7 46 23 56 17";
const DEFAULT_HOURS = "Lundi - Samedi : 10h - 20h; Vendredi : 10h - 12h | 14h - 20h; Dimanche : fermé";

/** Boutique physique. Téléphone et horaires peuvent être surchargés par l'environnement (NEXT_PUBLIC_SHOP_PHONE, NEXT_PUBLIC_SHOP_HOURS) ; horaires séparés par « ; ». */
export const SHOP = {
  name: "Marché de Yama",
  address: "22 rue de Paris, 94220 Charenton-le-Pont",
  phone: process.env.NEXT_PUBLIC_SHOP_PHONE?.trim() || DEFAULT_PHONE,
  hours: (process.env.NEXT_PUBLIC_SHOP_HOURS?.trim() || DEFAULT_HOURS).split(";").map((h) => h.trim()).filter(Boolean),
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("22 rue de Paris, 94220 Charenton-le-Pont")}`,
} as const;
