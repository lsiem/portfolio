import { getTranslations } from "next-intl/server";
import type { SkillDomain } from "../../content/shared/types";

export async function SkillGroups({ domains }: { domains: SkillDomain[] }) {
  const t = await getTranslations("skills");

  return (
    <div className="gap-x-12 sm:columns-2 lg:columns-3">
      {domains.map((domain) => (
        <div key={domain.domain} className="mb-8 break-inside-avoid">
          <h3 className="text-lg font-semibold text-accent">{domain.domain}</h3>
          <ul className="mt-3 space-y-1.5">
            {domain.skills.map((skill) => (
              <li key={skill.name} className="flex items-baseline justify-between gap-4">
                <span>{skill.name}</span>
                <span className="shrink-0 tabular-nums text-muted">
                  {t("years", { years: skill.years })}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
