import { useQuery } from "@tanstack/react-query";
import { chargerStatsDataDz, chargerStatsGithub } from "@/lib/stats-projets";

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
    etoiles: github.data?.etoiles ?? null,
  };
}
