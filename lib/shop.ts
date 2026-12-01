/** Boutique physique. Téléphone et horaires viennent de l'environnement (NEXT_PUBLIC_SHOP_PHONE, NEXT_PUBLIC_SHOP_HOURS) ; horaires séparés par « ; ». */
export const SHOP = {
  name: "Marché de Yama",
  address: "22 rue de Paris, 94220 Charenton-le-Pont",
  phone: process.env.NEXT_PUBLIC_SHOP_PHONE?.trim() || null,
  hours: (process.env.NEXT_PUBLIC_SHOP_HOURS ?? "").split(";").map((h) => h.trim()).filter(Boolean),
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("22 rue de Paris, 94220 Charenton-le-Pont")}`,
} as const;
