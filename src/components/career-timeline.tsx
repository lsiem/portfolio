import { getTranslations } from "next-intl/server";
import { formatMonth } from "@/lib/content";
import type { CareerEntry } from "../../content/shared/types";
import { ArrowUpRight, ChevronDown } from "./icons";

/** "2024-06" -> months since year 0, so positions are plain subtraction. */
function monthIndex(value: string): number {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}

/** One expandable row per employer, with a bar on a time axis they all share. */
export async function CareerTimeline({ entries }: { entries: CareerEntry[] }) {
  const t = await getTranslations("career");
  const common = await getTranslations("common");
  const period = (from: string, to: string | null) =>
    `${formatMonth(from)} – ${to ? formatMonth(to) : common("present")}`;

  // "Present" is the month of the build, like the footer year.
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const firstYear = Math.min(...entries.map((entry) => Number(entry.from.slice(0, 4))));
  const start = firstYear * 12;
  const percent = (index: number) => ((index - start) / (end - start)) * 100;
  const years = Array.from(
    { length: Math.ceil((end - start) / 12) },
    (_, i) => firstYear + i,
  ).filter((year) => percent(year * 12) < 94);

  return (
    <div>
      <div aria-hidden="true" className="hidden pl-6 pr-16 md:grid md:grid-cols-[1fr_1fr] md:gap-8">
        <div className="relative col-start-2 h-7 text-sm tabular-nums text-muted">
          {years.map((year) => (
            <span key={year} className="absolute" style={{ left: `${percent(year * 12)}%` }}>
              {year}
            </span>
          ))}
        </div>
      </div>
      <ol className="space-y-2">
        {entries.map((entry, i) => {
          const from = percent(monthIndex(entry.from));
          const to = entry.to ? percent(monthIndex(entry.to) + 1) : 100;
          return (
            <li key={entry.slug}>
              <details open={i === 0} className="career-row rounded bg-surface">
                <summary className="relative grid gap-x-8 gap-y-3 rounded py-4 pl-4 pr-12 sm:pl-6 sm:pr-16 md:grid-cols-[1fr_1fr] md:items-center">
                  <span>
                    <span className="block text-lg font-semibold leading-snug">
                      {entry.roles[0].title}
                    </span>
                    <span className="mt-0.5 block text-muted">{entry.org}</span>
                  </span>
                  <span className="block">
                    <span aria-hidden="true" className="relative block h-3">
                      <span
                        className={`absolute inset-y-0 rounded-sm bg-accent ${entry.to ? "opacity-45" : ""}`}
                        style={{ left: `${from}%`, width: `${to - from}%` }}
                      />
                    </span>
                    <span className="mt-2 block text-sm tabular-nums text-muted">
                      {period(entry.from, entry.to)}
                    </span>
                  </span>
                  <ChevronDown className="chevron absolute right-4 top-6 text-muted sm:right-6" />
                </summary>
                <div className="grid gap-x-12 gap-y-8 px-4 pb-6 pt-2 sm:px-6 lg:grid-cols-[3fr_2fr]">
                  <p className="text-muted lg:col-span-2">
                    {entry.orgUrl ? (
                      <a href={entry.orgUrl} target="_blank" rel="noreferrer" className="text-link">
                        {entry.org}
                        <ArrowUpRight className="ml-1 inline" />
                        <span className="sr-only"> ({common("opensInNewTab")})</span>
                      </a>
                    ) : (
                      entry.org
                    )}
                    <span className="ml-4 inline-block">{entry.location}</span>
                  </p>
                  <div className="space-y-8">
                  {entry.roles.map((role) => (
                    <div key={role.title} className="max-w-[70ch]">
                      {entry.roles.length > 1 && (
                        <h3 className="font-semibold">
                          {role.title}
                          <span className="block text-sm font-normal tabular-nums text-muted">
                            {period(role.from, role.to)}
                          </span>
                        </h3>
                      )}
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-accent">
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <p className="mt-3 text-muted">
                        <span className="sr-only">{t("stack")}: </span>
                        {role.stack.join(", ")}
                      </p>
                    </div>
                  ))}
                  </div>
                  {entry.reference && (
                    <figure className="max-w-[60ch]">
                      <blockquote className="text-xl font-medium leading-snug">
                        <p>{t("quote", { text: entry.reference.quote })}</p>
                      </blockquote>
                      <figcaption className="mt-3 text-muted">
                        {entry.reference.source}, {formatMonth(entry.reference.date)}
                        <br />
                        <a href="#contact" className="text-link">
                          {t("referenceOnRequest")}
                        </a>
                      </figcaption>
                    </figure>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
