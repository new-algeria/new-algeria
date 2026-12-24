// Chiffres en direct des cartes « Projets » : membres de data-dz, téléchargements servis
// (site et API publique), réponses de DjazAI et étoiles GitHub de l'organisation. Lus depuis le navigateur,
// sans clé : l'API de data-dz est ouverte (CORS *) et l'API GitHub accepte 60 appels
// par heure et par visiteur sans jeton.

export const URL_STATS_DATA_DZ = "https://api.data-dz.com/v1/stats";
export const URL_DEPOTS_GITHUB = "https://api.github.com/orgs/new-algeria/repos?type=public&per_page=100";

export interface StatsDataDz {
  membres: number | null;
  telechargements: number | null;
  reponsesDjazai: number | null;
}

export interface StatsGithub {
  etoiles: number;
  depots: number;
}

const entier = (valeur: unknown): number | null =>
  typeof valeur === "number" && Number.isFinite(valeur) && valeur >= 0 ? Math.round(valeur) : null;

/** Lit la réponse de `/v1/stats` ; un champ absent (API pas encore à jour) donne `null`. */
export function lireStatsDataDz(reponse: unknown): StatsDataDz {
  const r = (reponse ?? {}) as Record<string, unknown>;
  return {
    membres: entier(r.nb_membres),
    telechargements: entier(r.nb_telechargements),
    reponsesDjazai: entier(r.nb_questions_djazai),
  };
}

/** En dessous, la carte DjazAI dit « Ouvert à tous » : un petit chiffre laisserait croire que personne ne s'en sert. */
export const SEUIL_REPONSES_DJAZAI = 100;

export const reponsesVisibles = (reponses: number | null): number | null =>
  reponses !== null && reponses >= SEUIL_REPONSES_DJAZAI ? reponses : null;

/** Additionne les étoiles des dépôts publics (les dépôts archivés comptent aussi). */
export function lireStatsGithub(reponse: unknown): StatsGithub | null {
  if (!Array.isArray(reponse)) return null;
  const depots = reponse.filter((d) => d && typeof d === "object" && !(d as { private?: boolean }).private);
  return {
    depots: depots.length,
    etoiles: depots.reduce((total, d) => total + (entier((d as { stargazers_count?: unknown }).stargazers_count) ?? 0), 0),
  };
}

/** 5440 → « 5 440 » (fr), « 5,440 » (en), chiffres occidentaux en arabe comme sur data-dz. */
export function formaterNombre(valeur: number, langue: string): string {
  const locale = langue.startsWith("ar") ? "ar-DZ-u-nu-latn" : langue.startsWith("en") ? "en-US" : "fr-FR";
  return new Intl.NumberFormat(locale).format(valeur);
}

export async function chargerStatsDataDz(): Promise<StatsDataDz> {
  const reponse = await fetch(URL_STATS_DATA_DZ);
  if (!reponse.ok) throw new Error(`stats data-dz : ${reponse.status}`);
  return lireStatsDataDz(await reponse.json());
}

export async function chargerStatsGithub(): Promise<StatsGithub | null> {
  const reponse = await fetch(URL_DEPOTS_GITHUB, { headers: { Accept: "application/vnd.github+json" } });
  if (!reponse.ok) throw new Error(`GitHub : ${reponse.status}`);
  return lireStatsGithub(await reponse.json());
}
