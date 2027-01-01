import type { ReactNode } from "react";

/** Page section with a heading and an optional intro. */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-16 sm:pt-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <header className="mb-8 sm:mb-14">
          <h2 id={`${id}-title`} className="display text-4xl sm:text-5xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-muted">{intro}</p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
