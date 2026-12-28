import { supabase } from "./supabase";

export interface Ecole {
  sigle: string;
  nom: string;
  logo: string;
}

export interface Visage {
  photo: string;
  ecole?: Ecole;
}

/** Au plus 6 photos ; sous 3, aucune (une ou deux seules font vide). */
const MAX_VISAGES = 6;
const MIN_VISAGES = 3;

/** Comptes GitHub de l'équipe, déjà présentée : leur photo ne revient pas parmi les membres tirés au hasard. */
export const IDS_GITHUB_EQUIPE = {
  berachem: 61350744,
  sabri: 102315258,
  nadhir: 183839058,
  mohamed: 58011042,
  hani: 195878584,
};

export const avatarGithub = (id: number) => `https://avatars.githubusercontent.com/u/${id}?v=4`;

const estHttps = (url: unknown): url is string => typeof url === "string" && /^https:\/\/\S+$/.test(url);
const estTexte = (texte: unknown): texte is string => typeof texte === "string" && texte.trim() !== "";
const estDeLEquipe = (photo: string) =>
  Object.values(IDS_GITHUB_EQUIPE).some((id) => new RegExp(`githubusercontent\\.com/u/${id}(\\D|$)`).test(photo));

function garder(visages: Visage[]): Visage[] {
  const uniques = visages.filter(
    (v, i) => !estDeLEquipe(v.photo) && visages.findIndex((autre) => autre.photo === v.photo) === i
  );
  return uniques.length >= MIN_VISAGES ? uniques.slice(0, MAX_VISAGES) : [];
}

/** Réponse de `visages_ecoles()` : photo et école, une ligne incomplète est ignorée. */
export function lireVisagesEcoles(brut: unknown): Visage[] {
  if (!Array.isArray(brut)) return [];
  return garder(
    brut.flatMap((ligne) => {
      const { avatar_url: photo, sigle, nom, logo_url: logo } = (ligne ?? {}) as Record<string, unknown>;
      return estHttps(photo) && estHttps(logo) && estTexte(sigle) && estTexte(nom) ? [{ photo, ecole: { sigle, nom, logo } }] : [];
    })
  );
}

/** Réponse de `accueil_communaute()` : photos seules. */
export function lireVisages(brut: unknown): Visage[] {
  const liste = (brut as { visages?: unknown } | null)?.visages;
  return Array.isArray(liste) ? garder(liste.filter(estHttps).map((photo) => ({ photo }))) : [];
}

/**
 * Photos de membres tirées au hasard par la base (fonctions publiques, migrations de data-dz) : sans nom ni lien,
 * jamais un membre bloqué ni un membre qui a décoché « Apparaître sur l'accueil ». L'école est toujours celle que le
 * membre a choisie et laissée publique. Pas assez de photos avec une école, ou fonction absente : photos seules.
 */
export async function chargerVisages(): Promise<Visage[]> {
  const avecEcole = await supabase.rpc("visages_ecoles");
  const visages = avecEcole.error ? [] : lireVisagesEcoles(avecEcole.data);
  if (visages.length) return visages;
  const { data, error } = await supabase.rpc("accueil_communaute");
  if (error) throw error;
  return lireVisages(data);
}
