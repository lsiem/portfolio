import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";
import { getContent } from "@/lib/content";
import { LED_ROWS, LED_WORDS } from "@/lib/led-name";

export const alt = "Lasse Siemoneit – Product Owner & Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PITCH = 6;

/** The LED board from the home page as an SVG data URI. */
function board(): string {
  const gap = 8;
  const margin = (size.width / PITCH - LED_WORDS[0].cols - gap - LED_WORDS[1].cols) / 2;
  let x = Math.floor(margin);
  const words = LED_WORDS.map((word) => {
    const group = `<g transform="translate(${x} 15)"><path d="${word.full}"/><path d="${word.dim}" opacity=".5"/></g>`;
    x += word.cols + gap;
    return group;
  }).join("");
  const rows = LED_ROWS + 30;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${rows * PITCH}" viewBox="0 0 ${size.width / PITCH} ${rows}"><rect width="100%" height="100%" fill="#070c18"/><g stroke="#ffb224" stroke-width=".84" stroke-linecap="round">${words}</g></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { contact } = getContent(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#1d4fc4",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={board()} width={size.width} height={(LED_ROWS + 30) * PITCH} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "space-between",
            padding: "56px 72px",
          }}
        >
          <div style={{ display: "flex", fontSize: 56 }}>{contact.role}</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
            <span>{contact.location}</span>
            <span>lsiem.de</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
