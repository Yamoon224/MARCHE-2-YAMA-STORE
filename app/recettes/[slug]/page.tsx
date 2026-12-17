import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { RecipeCard } from "@/components/recipes/RecipeCard";
import { RecipeIngredients } from "@/components/recipes/RecipeIngredients";
import { fetchRecipe, fetchRecipeCatalog } from "@/lib/api/content";
import { DIFFICULTY_LABEL, durationLabel, videoEmbedUrl } from "@/lib/recipes/recipes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await fetchRecipe(slug);
  if (!recipe) return { title: "Recette - Marché de Yama" };
  return pageMetadata(`Recette ${recipe.name} - Marché de Yama`, recipe.summary ?? `La recette ${recipe.name} avec ses ingrédients, à retrouver chez Marché de Yama.`, `/recettes/${slug}`);
}

/** Marqueur : indique que les métadonnées dépendent de données lues à la demande. */
async function DynamicMarker() {
  await connection();
  return null;
}

export default function RecipePage({ params }: Props) {
  return (
    <main className="mx-auto w-[min(860px,calc(100%-28px))] py-6 sm:py-10">
      <Suspense fallback={<p className="text-muted">Chargement de la recette…</p>}>
        <Detail params={params} />
      </Suspense>
      <Suspense>
        <DynamicMarker />
      </Suspense>
    </main>
  );
}

async function Detail({ params }: Props) {
  await connection();
  const { slug } = await params;
  const recipe = await fetchRecipe(slug);
  if (recipe === undefined) notFound();
  if (recipe === null) {
    return <p role="status" className="mx-auto my-12 w-[min(820px,calc(100%-28px))] rounded-lg border border-line bg-white p-4 text-sm">La recette est momentanément indisponible. Réessayez dans un instant.</p>;
  }

  const steps = recipe.steps ?? [];
  const duration = durationLabel(recipe.durationMinutes);
  const embed = videoEmbedUrl(recipe.videoUrl);
  const others = ((await fetchRecipeCatalog()) ?? [])
    .filter((r) => r.slug !== recipe.slug)
    // Le même pays d'abord.
    .sort((a, b) => Number(b.country?.slug === recipe.country?.slug) - Number(a.country?.slug === recipe.country?.slug))
    .slice(0, 3);

  const sections = [
    { id: "ingredients", label: "Ingrédients", show: true },
    { id: "preparation", label: "Préparation", show: steps.length > 0 },
    { id: "video", label: "Vidéo", show: Boolean(recipe.videoUrl) },
    { id: "conseils", label: "Conseils", show: Boolean(recipe.tip) },
  ].filter((s) => s.show);

  return (
    <>
      <p className="text-sm"><Link href="/recettes" className="font-bold underline">← Nos recettes</Link></p>

      {recipe.imageUrl ? (
        <ImageWithFallback src={recipe.imageUrl} alt={recipe.name} className="mt-4 aspect-[4/3] w-full rounded-[22px] object-contain!" />
      ) : (
        <span aria-hidden="true" className="mt-4 grid h-[180px] w-full place-items-center rounded-[22px] bg-gradient-to-br from-[#fff0d5] to-[#f3d49b] text-8xl">{recipe.icon ?? "🍲"}</span>
      )}

      {recipe.country && (
        <Link href={`/recettes?pays=${recipe.country.slug}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ffdc37] px-3 py-1 text-sm font-extrabold text-[#154d2b]">
          {recipe.country.flagUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- drapeau fourni par le backoffice
            <img src={recipe.country.flagUrl} alt="" className="h-4 w-6 object-contain" />
          )}
          {recipe.country.name}
        </Link>
      )}
      <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{recipe.name}</h1>
      {recipe.summary && <p className="mt-2 leading-7 text-muted">{recipe.summary}</p>}

      <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
        {[
          [duration ?? "-", "Préparation + cuisson"],
          [DIFFICULTY_LABEL[recipe.difficulty ?? "facile"], "Difficulté"],
          [`${recipe.servings ?? 4} personnes`, "Portions (ajustables)"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-xl border border-line bg-white p-3">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-sm font-extrabold sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="Sommaire de la recette" className="mt-5 flex gap-2 overflow-x-auto">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-extrabold hover:bg-black/5">{s.label}</a>
        ))}
      </nav>

      <section id="ingredients" className="mt-8 scroll-mt-24">
        <h2 className="mb-3 text-2xl font-extrabold">Ingrédients</h2>
        <RecipeIngredients recipe={recipe} />
      </section>

      {steps.length > 0 && (
        <section id="preparation" className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-extrabold">Préparation</h2>
          <p className="text-sm text-muted">{steps.length} étape{steps.length > 1 ? "s" : ""}</p>
          <ol className="mt-4 grid gap-3">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red font-extrabold text-white">{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="font-extrabold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6">{s.text}</p>
                  {s.minutes ? <p className="mt-1 text-xs font-bold text-muted">⏱ {durationLabel(s.minutes)}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {recipe.videoUrl && (
        <section id="video" className="mt-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-extrabold">La recette en vidéo</h2>
          {embed ? (
            <iframe src={embed} title={`Vidéo : ${recipe.name}`} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" className="aspect-video w-full rounded-2xl border-0" />
          ) : (
            <a href={recipe.videoUrl} target="_blank" rel="noopener noreferrer" className="font-extrabold text-brand-red underline">Regarder la vidéo →</a>
          )}
        </section>
      )}

      {recipe.tip && (
        <aside id="conseils" className="mt-10 scroll-mt-24 rounded-2xl border border-[#f1d27a] bg-[#fff8dd] p-4">
          <h2 className="font-extrabold">Conseil de Yama</h2>
          <p className="mt-1 text-sm leading-6">{recipe.tip}</p>
        </aside>
      )}

      {others.length > 0 && (
        <section className="mt-12" aria-labelledby="autres-titre">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 id="autres-titre" className="text-2xl font-extrabold">D&apos;autres recettes de chez nous</h2>
            <Link href="/recettes" className="text-sm font-extrabold text-brand-green underline">Voir toutes →</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {others.map((r) => <li key={r.slug} className="grid"><RecipeCard recipe={r} /></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
