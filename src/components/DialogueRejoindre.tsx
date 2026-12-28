import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { ChevronRight, PenLine, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EMAIL_CONTACT, URL_GITHUB } from "@/lib/routes";
import { NombreMembres } from "./NombreMembres";

interface DialogueRejoindreProps {
  ouvert: boolean;
  onOuvertChange: (ouvert: boolean) => void;
}

/**
 * Fenêtre « Rejoignez New Algeria » : nos projets GitHub, ou nous écrire pour intégrer l'équipe.
 * Les invitations dans l'organisation sont envoyées par un admin depuis GitHub : jamais depuis le navigateur,
 * un jeton placé dans le site serait lisible par tous les visiteurs.
 */
export const DialogueRejoindre = ({ ouvert, onOuvertChange }: DialogueRejoindreProps) => {
  const { t } = useTranslation();
  const lienEmail = `mailto:${EMAIL_CONTACT}?subject=${encodeURIComponent(t("joinUs.emailSubject"))}&body=${encodeURIComponent(
    t("joinUs.emailBody")
  )}`;

  return (
    <Dialog open={ouvert} onOpenChange={onOuvertChange}>
      <DialogContent className="dz-join w-[calc(100%-2rem)] max-w-xl gap-0 overflow-hidden rounded-[1.75rem] border-0 p-0 sm:rounded-[1.75rem]">
        <div className="dz-join-header">
          <span className="dz-join-dots" aria-hidden="true" />
          <span className="dz-join-icon" aria-hidden="true">
            <Users />
          </span>
          <DialogTitle className="dz-join-title font-display">{t("joinUs.modalTitle")}</DialogTitle>
          <DialogDescription className="dz-join-subtitle">{t("joinUs.modalSubtitle")}</DialogDescription>
          <NombreMembres className="dz-join-membres" />
        </div>

        <div className="dz-join-body">
          <a href={URL_GITHUB} target="_blank" rel="noopener noreferrer" className="dz-join-card dz-join-write">
            <span className="dz-join-write-icon" aria-hidden="true">
              <FontAwesomeIcon icon={faGithub} />
            </span>
            <span className="dz-join-write-text">
              <span className="dz-join-card-title">{t("joinUs.githubTitle")}</span>
              <span className="dz-join-card-desc">{t("joinUs.githubDescription")}</span>
            </span>
            <ChevronRight className="dz-join-write-arrow" aria-hidden="true" />
          </a>

          <a href={lienEmail} className="dz-join-card dz-join-write">
            <span className="dz-join-write-icon" aria-hidden="true">
              <PenLine />
            </span>
            <span className="dz-join-write-text">
              <span className="dz-join-card-title">{t("joinUs.teamTitle")}</span>
              <span className="dz-join-card-desc">{t("joinUs.teamDescription")}</span>
            </span>
            <ChevronRight className="dz-join-write-arrow" aria-hidden="true" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
};
