import type { SkillLevel } from "../../content/shared/types";

/** Four bars, filled up to the level. Without a label it is decorative. */
export function LevelMeter({ level, label }: { level: SkillLevel; label?: string }) {
  return (
    <span
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className="flex shrink-0 gap-[3px]"
    >
      {[1, 2, 3, 4].map((step) => (
        <span
          key={step}
          className={`h-4 w-1.5 rounded-[1px] bg-current ${step <= level ? "" : "opacity-20"}`}
        />
      ))}
    </span>
  );
}
