import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";
import { NAV_ITEMS } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  const t = await getTranslations("nav");

  return (
    <header className="sticky top-0 z-40 bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-1 px-4 sm:px-6">
        <Link
          href="/"
          aria-label={`Lasse Siemoneit, ${t("home")}`}
          translate="no"
          className="display mr-auto py-2 text-xl"
        >
          lsiem
        </Link>
        <nav aria-label={t("label")} className="mr-3 hidden lg:block">
          <ul className="flex items-center">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 font-medium text-muted decoration-2 underline-offset-8 hover:text-fg hover:underline"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LocaleSwitcher />
        <ThemeToggle />
        <MobileMenu />
      </div>
    </header>
  );
}
