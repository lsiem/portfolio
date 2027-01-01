import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CareerTimeline } from "@/components/career-timeline";
import { CopyEmailButton } from "@/components/copy-email-button";
import { GithubHeatmap } from "@/components/github-heatmap";
import { cvPath, Hero } from "@/components/hero";
import { Download, Github, Linkedin, Mail } from "@/components/icons";
import { ProjectPlaces } from "@/components/project-places";
import { Section } from "@/components/section";
import { SkillGroups } from "@/components/skill-groups";
import { Link } from "@/i18n/navigation";
import { formatMonth, getContent, getPage, getSkillMatrix } from "@/lib/content";
import { getContributionCalendar, githubLoginFromUrl } from "@/lib/github";
import {
  localeAlternates,
  openGraphMetadata,
  personJsonLd,
  siteMetadataBase,
} from "@/lib/seo";

type Props = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { contact } = getContent(locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: siteMetadataBase,
    title: t("title"),
    description: contact.valueProp,
    alternates: localeAlternates("/"),
    ...openGraphMetadata({
      title: t("title"),
      description: contact.valueProp,
      locale,
      pathname: "/",
      type: "profile",
    }),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const content = getContent(locale);
  const { contact } = content;
  const matrix = getSkillMatrix(locale);
  const about = getPage(locale, "about");
  const calendar = await getContributionCalendar(githubLoginFromUrl(contact.github));

  const nav = await getTranslations("nav");
  const t = await getTranslations();

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd(contact, locale)).replace(/</g, "\\u003c"),
        }}
      />
      <Hero contact={contact} />

      <Section id="projects" title={nav("projects")} intro={t("projects.intro")}>
        <ProjectPlaces projects={content.projects} />
      </Section>

      <Section id="career" title={nav("career")} intro={t("career.intro")}>
        <CareerTimeline entries={content.career} />
      </Section>

      <Section id="skills" title={nav("skills")} intro={t("skills.intro")}>
        <SkillGroups domains={content.skillDomains} />
        <div className="mt-6 grid gap-x-12 gap-y-10 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-accent">{t("credentials.methods")}</h3>
            <p className="mt-3 leading-relaxed">{content.methods.join(", ")}</p>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-accent">{t("credentials.certificates")}</h3>
            <ul className="mt-3 space-y-3">
              {content.certificates.map((cert) => (
                <li key={cert.code}>
                  <p>{cert.title}</p>
                  <p className="text-muted">
                    {cert.issuer} {cert.code}, {formatMonth(cert.date)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/skills" className="button">
            {t("skills.matrixCta")}
          </Link>
          <p className="max-w-md text-muted">{t("skills.matrixText", { count: matrix.length })}</p>
        </div>
      </Section>

      <Section id="about" title={nav("about")}>
        <div className="grid items-center gap-8 md:grid-cols-[16rem_1fr] md:gap-14">
          {/* Pale on purpose: the cutout has see-through gaps in the white shirt. */}
          <div className="aspect-[4/5] w-full max-w-56 bg-[#dbe5fb] md:max-w-64 overflow-hidden rounded">
            <Image
              src="/lasse-comic-portrait-cutout.webp"
              alt={t("about.photoAlt")}
              width={720}
              height={1029}
              sizes="16rem"
              className="size-full object-cover object-top"
            />
          </div>
          <div>
            <p className="max-w-2xl text-2xl font-medium leading-snug sm:text-3xl">
              {about?.description}
            </p>
            <p className="mt-6">
              <Link href="/about" className="text-link">
                {t("about.readMore")}
              </Link>
            </p>
          </div>
        </div>
        {calendar && (
          <div className="mt-14">
            <h3 className="mb-4 text-lg font-semibold text-accent">{t("activity.title")}</h3>
            <GithubHeatmap
              calendar={calendar}
              summary={t("activity.summary", { count: calendar.totalContributions })}
            />
          </div>
        )}
      </Section>

      <section id="contact" aria-labelledby="contact-title" className="floor mt-16 sm:mt-28">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 id="contact-title" className="display max-w-3xl text-4xl sm:text-5xl">
            {t("contact.headline")}
          </h2>
          <p className="mt-5 max-w-xl text-lg">{t("contact.intro")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="button">
              <Mail />
              {contact.email}
            </a>
            <CopyEmailButton email={contact.email} />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
            {[
              { href: contact.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: contact.github, label: "GitHub", Icon: Github },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-2 font-medium underline-offset-4 hover:underline">
                  <Icon />
                  {label}
                  <span className="sr-only">({t("common.opensInNewTab")})</span>
                </a>
              </li>
            ))}
            <li>
              <a href={cvPath(locale)} className="inline-flex items-center gap-2 py-2 font-medium underline-offset-4 hover:underline">
                <Download />
                {t("contact.downloadCv")} ({t("contact.downloadCvNote")})
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
