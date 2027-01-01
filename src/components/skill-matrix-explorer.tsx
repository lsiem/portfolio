"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import type { MatrixRow } from "@/lib/content";
import type { SkillArea, SkillLevel } from "../../content/shared/types";
import { Search } from "./icons";
import { LevelMeter } from "./level-meter";

const LEVELS: SkillLevel[] = [1, 2, 3, 4];

export function SkillMatrixExplorer({ rows }: { rows: MatrixRow[] }) {
  const t = useTranslations("matrix");
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<SkillArea | "all">("all");
  const [minLevel, setMinLevel] = useState<SkillLevel>(1);

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = rows.filter(
      (row) =>
        (area === "all" || row.area === area) &&
        row.level >= minLevel &&
        (needle === "" ||
          row.name.toLowerCase().includes(needle) ||
          row.category.toLowerCase().includes(needle)),
    );
    const map = new Map<string, { category: string; rows: MatrixRow[] }>();
    for (const row of filtered) {
      const group = map.get(row.categoryId) ?? { category: row.category, rows: [] };
      group.rows.push(row);
      map.set(row.categoryId, group);
    }
    return { total: filtered.length, list: [...map.entries()] };
  }, [rows, query, area, minLevel]);

  const filtersActive = query !== "" || area !== "all" || minLevel !== 1;
  const reset = () => {
    setQuery("");
    setArea("all");
    setMinLevel(1);
  };

  const areas: { value: SkillArea | "all"; label: string }[] = [
    { value: "all", label: t("areaAll") },
    { value: "software", label: t("areaSoftware") },
    { value: "infra", label: t("areaInfra") },
  ];

  const pill = (active: boolean) =>
    `grid h-11 place-items-center rounded border px-3 font-medium ${
      active ? "border-accent bg-accent text-accent-fg" : "border-line text-muted hover:text-fg"
    }`;

  return (
    <div>
      <div className="z-30 flex flex-col gap-4 rounded bg-surface p-4 lg:sticky lg:top-16 lg:shadow-md lg:flex-row lg:items-end">
        <label className="flex-1">
          <span className="mb-1.5 block text-sm text-muted">{t("search")}</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
              className="h-11 w-full rounded border border-line bg-bg pl-9 pr-3 placeholder:text-muted"
            />
          </span>
        </label>
        <fieldset>
          <legend className="mb-1.5 text-sm text-muted">{t("area")}</legend>
          <div className="flex flex-wrap gap-1.5">
            {areas.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={area === option.value}
                onClick={() => setArea(option.value)}
                className={pill(area === option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1.5 text-sm text-muted">{t("minLevel")}</legend>
          <div className="flex gap-1.5">
            {LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                aria-pressed={minLevel === level}
                aria-label={t("levelAria", { level })}
                onClick={() => setMinLevel(level)}
                className={pill(minLevel === level)}
              >
                <LevelMeter level={level} />
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 text-sm text-muted">
        <p aria-live="polite">{t("result", { count: groups.total })}</p>
        {filtersActive && (
          <button type="button" onClick={reset} className="text-link py-1">
            {t("reset")}
          </button>
        )}
      </div>

      {groups.total === 0 ? (
        <p className="mt-4 py-10 text-lg text-muted">{t("empty")}</p>
      ) : (
        <div className="mt-4 columns-1 gap-12 sm:columns-2 lg:columns-3">
          {groups.list.map(([id, group]) => (
            <section key={id} className="mb-10 break-inside-avoid">
              <h2 className="flex items-baseline justify-between gap-3 text-lg font-semibold text-accent">
                {group.category}
                <span className="text-base font-normal tabular-nums text-muted">{group.rows.length}</span>
              </h2>
              <ul className="mt-2">
                {group.rows.map((row) => (
                  <li key={row.name} className="flex items-center justify-between gap-4 py-1.5">
                    <span>{row.name}</span>
                    <LevelMeter level={row.level} label={t("levelAria", { level: row.level })} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
