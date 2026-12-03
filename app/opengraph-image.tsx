import { ImageResponse } from "next/og";
import { BOW_MARK_CHALK, BRAND, getOgSeason, loadLalezar, SEASON_OG_ART } from "@/lib/brand-og";

export const alt = "Books with Arwa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Re-generated hourly so the seasonal art follows the admin setting.
export const revalidate = 3600;

// Link preview: the coral wall with the walnut shelf from her videos, and
// the wordmark in chalk with the coral-deep title shadow.
export default async function OpenGraphImage() {
  const [lalezar, season] = await Promise.all([loadLalezar(), getOgSeason()]);
  const spines = [72, 90, 64, 96, 76, 86, 68, 92, 74, 82, 62, 94, 70, 88, 78, 66, 92, 70, 84, 60, 90, 74];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BRAND.coral,
          fontFamily: "Lalezar",
          position: "relative",
        }}
      >
        {/* Seasonal art: the tree stands on the shelf, the crescent hangs top corner. */}
        {season === "christmas" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={SEASON_OG_ART.christmas} width={176} height={220} alt="" style={{ position: "absolute", left: 70, bottom: 150 }} />
        )}
        {season === "ramadan" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={SEASON_OG_ART.ramadan} width={210} height={180} alt="" style={{ position: "absolute", right: 70, top: 40 }} />
        )}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BOW_MARK_CHALK} width={190} height={190} alt="" />
          <div
            style={{
              fontSize: 120,
              lineHeight: 1,
              color: BRAND.chalk,
              textShadow: `6px 6px 0 ${BRAND.coralDeep}`,
            }}
          >
            Books with Arwa
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 130, padding: "0 40px" }}>
          {spines.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                background: BRAND.books[i % BRAND.books.length],
                borderRadius: "6px 6px 0 0",
              }}
            />
          ))}
        </div>
        <div style={{ height: 22, background: BRAND.walnut }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Lalezar", data: lalezar, style: "normal", weight: 400 }] },
  );
}
