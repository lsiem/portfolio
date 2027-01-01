"use client";

import { useTranslations } from "next-intl";
import { THEME_COLORS } from "@/lib/theme";
import { Moon, Sun } from "./icons";

/**
 * Two-state theme switch. Light is the default; the choice is stored in
 * localStorage and applied before paint by the inline script in the layout.
 * Both icons are rendered and toggled via CSS, so there is no hydration
 * mismatch and no state to sync.
 */
export function ThemeToggle() {
  const t = useTranslations("theme");

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[next]);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice simply lasts for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="icon-button"
    >
      <span className="sr-only [[data-theme=dark]_&]:hidden">{t("toDark")}</span>
      <span className="sr-only hidden [[data-theme=dark]_&]:inline">{t("toLight")}</span>
      <Moon className="[[data-theme=dark]_&]:hidden" />
      <Sun className="hidden [[data-theme=dark]_&]:block" />
    </button>
  );
}
