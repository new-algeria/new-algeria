import React from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAutoSlide } from "@/hooks/use-auto-slide";
import { useStatsProjets } from "@/hooks/use-stats-projets";
import { formaterNombre } from "@/lib/stats-projets";

const ProjectsSection = () => {
  const { t, i18n } = useTranslation();
  const stats = useStatsProjets();
  const rowRef = React.useRef<HTMLDivElement>(null);
  useAutoSlide(rowRef);

  const projects = [
    {
      key: "dataDz",
      href: "https://www.data-dz.com",
      logo: (
        <img
          src="/assets/img/data-dz-logo.png"
          alt="Logo data-dz"
          className="dz-project-logo-img"
        />
      ),
      name: (
        <>
          data<span className="text-[#10b981]">-dz</span>
        </>
      ),
      stat: stats.membres,
    },
    {
      key: "apiDz",
      href: "https://www.data-dz.com/api",
      // Même logo que data-dz, teinté en violet
      logo: (
        <img
          src="/assets/img/data-dz-logo.png"
          alt="Logo data-dz/api"
          className="dz-project-logo-img dz-logo-violet"
        />
      ),
      name: (
        <>
          data<span className="text-[#10b981]">-dz</span>
          <span className="text-[#8b5cf6]">/api</span>
        </>
      ),
      stat: stats.telechargements,
    },
    {
      key: "community",
      href: "https://github.com/new-algeria",
      logo: (
        <span className="dz-project-logo-icon dz-project-logo-dark">
          <FontAwesomeIcon icon={faGithub} />
        </span>
      ),
      name: t("projects.community.name"),
      stat: stats.etoiles,
    },
    {
      key: "djazai",
      href: "https://www.data-dz.com/djazai",
      // Même logo que data-dz, teinté en bleu
      logo: (
        <img
          src="/assets/img/data-dz-logo.png"
          alt="Logo DjazAI"
          className="dz-project-logo-img dz-logo-blue"
        />
      ),
      name: (
        <>
          Djaz<span className="text-[#2f80ed]">AI</span>
        </>
      ),
      stat: stats.reponsesDjazai,
      status: stats.enAttente || stats.reponsesDjazai !== null ? undefined : t("projects.djazai.status"),
    },
  ];

  return (
    <section className="dz-projects" id="projets">
      <div className="container">
        <div className="dz-projects-head">
          <h2 className="mb-section-title font-display">{t("projects.title")}</h2>
          <a
            href="https://github.com/new-algeria"
            target="_blank"
            rel="noopener noreferrer"
            className="dz-projects-link"
          >
            {t("projects.browse")} <span className="mb-chevron">›</span>
          </a>
        </div>
        <div ref={rowRef} className="dz-projects-grid mb-row">
          {projects.map((project) => (
            <a
              key={project.key}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="dz-project mb-surface mb-lift"
            >
              <span className="dz-project-top">
                {project.logo}
                <ArrowUpRight className="dz-project-arrow" aria-hidden="true" />
              </span>
              <span className="dz-project-name font-display">{project.name}</span>
              <span className="dz-project-desc">
                {t(`projects.${project.key}.description`)}
              </span>
              {project.stat != null && (
                <span className="dz-project-stat">
                  <span className="dz-project-stat-value font-display">
                    {formaterNombre(project.stat, i18n.language)}
                  </span>
                  <span className="dz-project-stat-label">
                    <span className="dz-project-stat-dot" aria-hidden="true" />
                    {t(`projects.${project.key}.stat`)}
                  </span>
                </span>
              )}
              {project.status && (
                <span className="dz-project-status">
                  <span className="dz-project-status-dot" aria-hidden="true" />
                  {project.status}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
