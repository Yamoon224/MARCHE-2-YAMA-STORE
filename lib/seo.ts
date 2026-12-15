import type { Metadata } from "next";

/**
 * Métadonnées d'une page : titre et description propres, y compris pour Open Graph et Twitter
 * (sans cela, la page hériterait du titre et de la description de l'accueil), plus l'URL canonique.
 */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
  };
}
