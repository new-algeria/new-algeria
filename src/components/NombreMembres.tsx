import { Trans, useTranslation } from "react-i18next";
import { useStatsProjets } from "@/hooks/use-stats-projets";
import { formaterNombre } from "@/lib/stats-projets";
import { cn } from "@/lib/utils";

/**
 * « 769 membres dans la communauté » : comptes partagés par New Algeria et data-dz, lus dans l'API publique.
 * Garde sa place pendant le chargement ; rien si le nombre est indisponible (jamais de chiffre écrit en dur).
 */
export const NombreMembres = ({ className }: { className?: string }) => {
  const { i18n } = useTranslation();
  const { membres, enAttente } = useStatsProjets();
  if (membres === null && !enAttente) return null;
  return (
    <p className={cn(className, membres === null && "invisible")} aria-hidden={membres === null}>
      <Trans i18nKey="joinUs.membersCount" values={{ nombre: formaterNombre(membres ?? 0, i18n.language) }} components={[<strong key="n" />]} />
    </p>
  );
};
