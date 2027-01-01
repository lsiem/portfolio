import { getLocale, getTranslations } from "next-intl/server";
import type { ContactInfo } from "../../content/shared/types";
import { Download } from "./icons";
import { LedBoard } from "./led-board";

/** CV PDF for the given locale (built by `pnpm build:cv`). */
export const cvPath = (locale: string) =>
  `/cv/Lasse-Siemoneit-CV-${locale === "en" ? "en" : "de"}.pdf`;

/** Handball goal area: the 6 m line and the dashed 9 m line, seen from above. */
function CourtLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 200"
      className="pointer-events-none absolute left-[max(47rem,58%)] top-0 hidden h-[30rem] w-auto opacity-40 lg:block"
      fill="none"
      stroke="#fff"
      strokeWidth="2.5"
    >
      <path d="M62 0A120 120 0 0 0 182 120h36A120 120 0 0 0 338 0" />
      <path d="M2 0A180 180 0 0 0 182 180h36A180 180 0 0 0 398 0" strokeDasharray="9 9" />
      <path d="M190 138h20" />
    </svg>
  );
}

export async function Hero({ contact }: { contact: ContactInfo }) {
  const t = await getTranslations("hero");
  const locale = await getLocale();

  return (
    <section>
      <h1>
        <span className="sr-only">{contact.name}</span>
        <LedBoard />
      </h1>
      <div className="floor relative overflow-hidden">
        <CourtLines />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <p className="display max-w-3xl text-3xl sm:text-5xl">{contact.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">{contact.valueProp}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="button">
              {t("ctaProjects")}
            </a>
            <a href={cvPath(locale)} className="button button-quiet">
              <Download />
              {t("ctaCv")}
            </a>
          </div>
          <p className="mt-8 text-muted">
            {contact.status}
            <br />
            {contact.location}
          </p>
        </div>
      </div>
    </section>
  );
}
