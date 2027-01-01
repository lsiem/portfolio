"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("common");
  const target = locale === "de" ? "en" : "de";

  return (
    <Link
      href={pathname}
      locale={target}
      lang={target}
      aria-label={t("switchLocaleAria")}
      className="icon-button text-sm font-semibold uppercase"
    >
      {target}
    </Link>
  );
}
