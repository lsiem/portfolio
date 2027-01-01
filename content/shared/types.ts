/**
 * Shared content contract. Per-locale modules under content/de and content/en
 * use `satisfies` against these types, so the compiler enforces that both
 * languages have the same shape.
 */

/** "YYYY-MM" month string, e.g. "2021-12". */
export type YearMonth = `${number}-${number}`;

export type CareerRole = {
  title: string;
  from: YearMonth;
  /** `null` means "present". */
  to: YearMonth | null;
  points: string[];
  stack: string[];
};

export type CareerEntry = {
  slug: string;
  org: string;
  orgUrl?: string;
  location: string;
  from: YearMonth;
  /** `null` means "present". */
  to: YearMonth | null;
  roles: CareerRole[];
  /**
   * Short quote from an employment reference. Only the quote goes into the
   * public repo — the reference itself is shared on request (signatures,
   * birthdate and internal names stay out).
   */
  reference?: CareerReference;
};

export type CareerReference = {
  quote: string;
  /** e.g. "Zwischenzeugnis, VALUNY GmbH". */
  source: string;
  date: YearMonth;
};

/** Where a project runs; the home page groups projects by this, in this order. */
export const PROJECT_PLACES = ["health", "shop", "hall", "web"] as const;
export type ProjectPlace = (typeof PROJECT_PLACES)[number];

export type Project = {
  slug: string;
  title: string;
  /** Short line under the title, e.g. "Vidama GmbH · Alleinentwickler". */
  context: string;
  summary: string;
  tags: string[];
  url?: string;
  place: ProjectPlace;
  /** How content travels through the system, as short steps in order. */
  flow?: [string, string, string];
  /** flagship = largest type, feature = full entry, compact = list row. */
  size: "flagship" | "feature" | "compact";
  /** Slug of a case study under content/<locale>/case-studies, if one exists. */
  caseStudy?: string;
};

export type Skill = {
  name: string;
  years: number;
};

export type SkillDomain = {
  domain: string;
  skills: Skill[];
};

export type Certificate = {
  title: string;
  code: string;
  issuer: string;
  /** "YYYY-MM" */
  date: YearMonth;
};

/**
 * Contact info: role-relevant facts only. Deliberately no phone, birthdate
 * or street address (public repo, data minimization).
 */
export type ContactInfo = {
  name: string;
  role: string;
  valueProp: string;
  location: string;
  /** Current position, shown under the role in the hero. */
  status: string;
  email: string;
  github: string;
  linkedin: string;
};

export type SkillArea = "software" | "infra";

/** 1 = "+", 4 = "++++" (see the legend in messages/*.json). */
export type SkillLevel = 1 | 2 | 3 | 4;

export type MatrixCategory = {
  id: string;
  area: SkillArea;
  label: { de: string; en: string };
};

export type MatrixSkill = {
  name: string;
  /** English name where it differs from the German one. */
  nameEn?: string;
  category: string;
  level: SkillLevel;
};
