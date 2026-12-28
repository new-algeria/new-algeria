import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Crown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { avatarGithub, chargerVisages, IDS_GITHUB_EQUIPE, type Ecole } from "@/lib/communaute";
import { cn } from "@/lib/utils";

const ENP: Ecole = { sigle: "ENP", nom: "École nationale polytechnique", logo: "/assets/img/ecoles/enp.webp" };
const USTHB: Ecole = {
  sigle: "USTHB",
  nom: "Université des sciences et de la technologie Houari-Boumediene",
  logo: "/assets/img/ecoles/usthb.webp",
};

// Équipe tenue à la main : jamais de jeton GitHub dans le site.
const FONDATEURS = [
  { nom: "Berachem", photo: avatarGithub(IDS_GITHUB_EQUIPE.berachem), lien: "https://github.com/Berachem" },
  { nom: "Sabri", photo: avatarGithub(IDS_GITHUB_EQUIPE.sabri), lien: "https://github.com/prosabd" },
];
const EQUIPE = [
  { nom: "Nadhir", photo: avatarGithub(IDS_GITHUB_EQUIPE.nadhir), ecole: ENP },
  { nom: "Mohamed", photo: avatarGithub(IDS_GITHUB_EQUIPE.mohamed), ecole: ENP },
  { nom: "Hani", photo: avatarGithub(IDS_GITHUB_EQUIPE.hani), ecole: USTHB },
];

/** Photo ronde avec le logo de l'école dans le coin. Jamais cliquable ; une photo illisible disparaît. */
const Rond = ({ photo, ecole, nom, rang }: { photo: string; ecole?: Ecole; nom?: string; rang: number }) => {
  const [visible, setVisible] = useState(true);
  const [logoVisible, setLogoVisible] = useState(true);
  if (!visible) return null;
  const legende = [nom, ecole?.sigle].filter(Boolean).join(" · ");
  return (
    <li className={cn("dz-rond", nom && "dz-rond-equipe")} style={{ animationDelay: `${rang * 70}ms` }}>
      <img
        className="dz-rond-photo"
        src={photo}
        alt={nom ?? ""}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setVisible(false)}
      />
      {ecole && logoVisible && (
        <span className="dz-rond-ecole">
          <img src={ecole.logo} alt={ecole.nom} loading="lazy" decoding="async" onError={() => setLogoVisible(false)} />
        </span>
      )}
      {legende && (
        <span className="dz-rond-legende" aria-hidden="true">
          {legende}
        </span>
      )}
    </li>
  );
};

/** Les deux fondateurs en grand, puis l'équipe et quelques membres au hasard avec leur école. */
export const EquipeEtMembres = () => {
  const { t } = useTranslation();
  const { data: visages = [] } = useQuery({
    queryKey: ["visages-membres"],
    queryFn: chargerVisages,
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: false,
  });

  return (
    <div className="dz-equipe">
      <ul className="dz-fondateurs">
        {FONDATEURS.map(({ nom, photo, lien }) => (
          <li key={nom}>
            <a href={lien} target="_blank" rel="noopener noreferrer" className="dz-fondateur">
              <span className="dz-fondateur-photo">
                <img src={photo} alt="" width={112} height={112} />
                <span className="dz-fondateur-couronne">
                  <Crown aria-hidden="true" />
                </span>
              </span>
              <span className="dz-fondateur-nom">{nom}</span>
              <span className="dz-fondateur-role">{t("timeline.cofounder")}</span>
            </a>
          </li>
        ))}
      </ul>
      <ul className="dz-ronds">
        {EQUIPE.map((membre, rang) => (
          <Rond key={membre.nom} {...membre} rang={rang} />
        ))}
        {visages.map((visage, rang) => (
          <Rond key={visage.photo} {...visage} rang={EQUIPE.length + rang} />
        ))}
      </ul>
    </div>
  );
};
