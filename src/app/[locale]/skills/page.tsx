import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BackLink } from "@/components/back-link";
import { LevelMeter } from "@/components/level-meter";
import { SkillMatrixExplorer } from "@/components/skill-matrix-explorer";
import { getSkillMatrix } from "@/lib/content";
import { localeAlternates, openGraphMetadata, siteMetadataBase } from "@/lib/seo";

type Props = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = `${t("skillsTitle")} – Lasse Siemoneit`;

  return {
    metadataBase: siteMetadataBase,
    title,
    description: t("skillsDescription"),
    alternates: localeAlternates("/skills"),
    ...openGraphMetadata({
      title,
      description: t("skillsDescription"),
      locale,
      pathname: "/skills",
    }),
  };
}

export default async function SkillsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("matrix");
  const rows = getSkillMatrix(locale);

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        <BackLink href="/#skills">{t("back")}</BackLink>
        <header className="mt-8 max-w-2xl">
          <h1 className="display mt-6 text-4xl sm:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{t("intro")}</p>
        </header>

        <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {([1, 2, 3, 4] as const).map((level) => (
            <div key={level}>
              <dt className="text-accent">
                <LevelMeter level={level} label={t("levelAria", { level })} />
              </dt>
              <dd className="mt-2 leading-relaxed text-muted">{t(`level${level}`)}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <SkillMatrixExplorer rows={rows} />
        </div>
      </div>
    </main>
  );
}
