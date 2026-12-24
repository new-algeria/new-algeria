import { useQuery } from "@tanstack/react-query";
import { chargerStatsDataDz, chargerStatsGithub, reponsesVisibles } from "@/lib/stats-projets";

const CINQ_MINUTES = 5 * 60 * 1000;

/** Deux requêtes séparées : si GitHub refuse (limite d'appels), les chiffres de data-dz restent. */
export function useStatsProjets() {
  const dataDz = useQuery({
    queryKey: ["stats-projets", "data-dz"],
    queryFn: chargerStatsDataDz,
    staleTime: CINQ_MINUTES,
    refetchInterval: CINQ_MINUTES,
    retry: 1,
  });
  const github = useQuery({
    queryKey: ["stats-projets", "github"],
    queryFn: chargerStatsGithub,
    staleTime: 30 * 60 * 1000,
    retry: false,
  });
  return {
    membres: dataDz.data?.membres ?? null,
    telechargements: dataDz.data?.telechargements ?? null,
    reponsesDjazai: reponsesVisibles(dataDz.data?.reponsesDjazai ?? null),
    /** Chiffres de data-dz pas encore lus : la carte DjazAI attend avant de choisir entre chiffre et statut. */
    enAttente: dataDz.isPending,
    etoiles: github.data?.etoiles ?? null,
  };
}
