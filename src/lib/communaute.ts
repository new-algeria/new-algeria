import { supabase } from "./supabase";

/** Au plus 5 photos ; sous 3, aucune (une ou deux seules font vide). */
const MAX_VISAGES = 5;
const MIN_VISAGES = 3;

/** Garde les adresses https de `accueil_communaute()`, sans doublon. */
export function lireVisages(brut: unknown): string[] {
  const liste = (brut as { visages?: unknown } | null)?.visages;
  if (!Array.isArray(liste)) return [];
  const visages = [...new Set(liste)].filter((url): url is string => typeof url === "string" && /^https:\/\/\S+$/.test(url));
  return visages.length >= MIN_VISAGES ? visages.slice(0, MAX_VISAGES) : [];
}

/**
 * Photos de membres tirées au hasard par la base (fonction publique `accueil_communaute`, migration de data-dz) :
 * sans nom ni lien, jamais un membre bloqué ni un membre qui a décoché « Apparaître sur l'accueil ».
 */
export async function chargerVisages(): Promise<string[]> {
  const { data, error } = await supabase.rpc("accueil_communaute");
  if (error) throw error;
  return lireVisages(data);
}
