import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { chargerVisages } from "@/lib/communaute";

const Visage = ({ src, rang }: { src: string; rang: number }) => {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <span className="dz-visage" style={{ animationDelay: `${rang * 90}ms` }}>
      <img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setVisible(false)} />
    </span>
  );
};

/** Quelques photos de membres, à la suite de l'équipe. Décoratives : le nombre de membres est écrit dessous. */
export const VisagesMembres = () => {
  const { data } = useQuery({
    queryKey: ["visages-membres"],
    queryFn: chargerVisages,
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  if (!data?.length) return null;
  return (
    <span className="dz-visages-membres" aria-hidden="true">
      {data.map((src, rang) => (
        <Visage key={src} src={src} rang={rang} />
      ))}
    </span>
  );
};
