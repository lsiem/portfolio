import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { PROJECT_PLACES, type Project } from "../../content/shared/types";
import { ArrowUpRight } from "./icons";

/** Library, regions, shop screen: one drawing per step of `Project.flow`. */
const FLOW_DRAWINGS: ReactNode[] = [
  <g key="library">
    <rect x="18" y="8" width="60" height="38" rx="2" opacity="0.35" />
    <rect x="30" y="18" width="60" height="38" rx="2" opacity="0.65" />
    <rect x="42" y="28" width="60" height="38" rx="2" />
    <path d="m66 39 14 8-14 8Z" fill="var(--surface)" />
  </g>,
  <g key="regions">
    <rect x="18" y="8" width="26" height="26" rx="2" />
    <rect x="48" y="8" width="26" height="26" rx="2" opacity="0.25" />
    <rect x="78" y="8" width="26" height="26" rx="2" />
    <rect x="18" y="38" width="26" height="26" rx="2" opacity="0.25" />
    <rect x="48" y="38" width="26" height="26" rx="2" />
    <rect x="78" y="38" width="26" height="26" rx="2" opacity="0.25" />
  </g>,
  <g key="screen">
    <rect x="18" y="8" width="86" height="48" rx="2" />
    <path d="M44 62h34v4H44z" />
    <path d="m53 21 20 11-20 11Z" fill="var(--surface)" />
  </g>,
];

function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol
      aria-label={label}
      className="mt-6 grid max-w-2xl grid-cols-3 gap-4 rounded bg-surface p-4 sm:gap-8 sm:p-6"
    >
      {steps.map((step, i) => (
        <li key={step} className="min-w-0">
          <svg viewBox="14 4 94 66" aria-hidden="true" className="w-full max-w-28" fill="var(--floor)">
            {FLOW_DRAWINGS[i]}
          </svg>
          <p className="mt-3 text-sm font-semibold leading-snug sm:text-base">{step}</p>
        </li>
      ))}
    </ol>
  );
}

/** Projects grouped by the place they run in. */
export async function ProjectPlaces({ projects }: { projects: Project[] }) {
  const t = await getTranslations("projects");
  const common = await getTranslations("common");

  const title = (project: Project) =>
    project.url ? (
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        className="decoration-1 underline-offset-4 hover:underline"
      >
        {project.title}
        <ArrowUpRight className="ml-1 inline text-muted" />
        <span className="sr-only"> ({common("opensInNewTab")})</span>
      </a>
    ) : (
      project.title
    );

  return (
    <div className="space-y-12 sm:space-y-24">
      {PROJECT_PLACES.map((place) => {
        const here = projects.filter((project) => project.place === place);
        if (here.length === 0) return null;
        const entries = here.filter((project) => project.size !== "compact");
        const compact = here.filter((project) => project.size === "compact");

        return (
          <section
            key={place}
            aria-labelledby={`place-${place}`}
            className="grid gap-x-12 gap-y-4 lg:grid-cols-[15rem_1fr]"
          >
            <h3
              id={`place-${place}`}
              className="text-xl font-semibold text-accent lg:sticky lg:top-24 lg:self-start"
            >
              {t(`place.${place}`)}
            </h3>
            <div className="min-w-0 space-y-10 sm:space-y-14">
              {entries.map((project) => {
                const flagship = project.size === "flagship";
                return (
                  <article key={project.slug}>
                    <h4
                      className={`display ${flagship ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}
                    >
                      {title(project)}
                    </h4>
                    <p className="mt-2 font-medium">{project.context}</p>
                    <p
                      className={`mt-4 max-w-[65ch] leading-relaxed text-muted ${flagship ? "text-lg sm:text-xl" : "sm:text-lg"}`}
                    >
                      {project.summary}
                    </p>
                    {project.flow && <Flow steps={project.flow} label={t("flow")} />}
                    {project.tags.length > 0 && (
                      <p className="mt-4 text-muted">{project.tags.join(", ")}</p>
                    )}
                    {project.caseStudy && (
                      <p className="mt-5">
                        <Link href={`/case-studies/${project.caseStudy}`} className="text-link">
                          {t("caseStudy")}
                          <span className="sr-only">: {project.title}</span>
                        </Link>
                      </p>
                    )}
                  </article>
                );
              })}
              {compact.length > 0 && (
                <ul className="space-y-5">
                  {compact.map((project) => (
                    <li key={project.slug} className="grid gap-x-8 gap-y-1 sm:grid-cols-[14rem_1fr]">
                      <h4 className="font-semibold">{title(project)}</h4>
                      <p className="max-w-[60ch] text-muted">{project.summary}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
