import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BackLink } from "@/components/back-link";
import { routing } from "@/i18n/routing";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { localeAlternates, openGraphMetadata, siteMetadataBase } from "@/lib/seo";

type Props = Readonly<{ params: Promise<{ locale: string; slug: string }> }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getCaseStudies(locale).map((caseStudy) => ({ locale, slug: caseStudy.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) return {};
  const pathname = `/case-studies/${slug}`;

  return {
    metadataBase: siteMetadataBase,
    title: `${caseStudy.title} – Lasse Siemoneit`,
    description: caseStudy.summary,
    alternates: localeAlternates(pathname),
    ...openGraphMetadata({
      title: caseStudy.title,
      description: caseStudy.summary,
      locale,
      pathname,
      type: "article",
    }),
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) notFound();
  const t = await getTranslations("caseStudy");

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        <BackLink href="/#projects">{t("backToProjects")}</BackLink>
        <header className="mt-8">
          <h1 className="display mt-6 text-4xl sm:text-5xl">
            {caseStudy.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{caseStudy.summary}</p>
          <dl className="mt-8 grid gap-6 rounded bg-surface p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <dt className="text-muted">{t("role")}</dt>
              <dd className="mt-1 font-semibold">{caseStudy.role}</dd>
            </div>
            <div>
              <dt className="text-muted">{t("period")}</dt>
              <dd className="mt-1 font-semibold tabular-nums">{caseStudy.period}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">{t("stack")}</dt>
              <dd className="mt-1 font-semibold">{caseStudy.stack.join(", ")}</dd>
            </div>
          </dl>
        </header>
        <article className="prose mt-12">
          <MDXContent code={caseStudy.mdx} />
        </article>
      </div>
    </main>
  );
}
