import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 items-center outline-none"
    >
      <div className="mx-auto w-full max-w-4xl px-4 py-24 sm:px-6">
        <p className="font-semibold text-accent">{t("font-semibold text-accent")}</p>
        <h1 className="display mt-6 text-4xl sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg text-muted">{t("description")}</p>
        <Link
          href="/"
          className="mt-8 button"
        >
          {t("backHome")}
        </Link>
      </div>
    </main>
  );
}
