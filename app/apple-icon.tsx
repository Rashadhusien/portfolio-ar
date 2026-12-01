import { ImageResponse } from "next/og";
import { BOW_MARK_CHALK, BRAND } from "@/lib/brand-og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon: the chalk bow mark on the coral tile. iOS rounds
// the corners itself, so the tile is square.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND.coral,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BOW_MARK_CHALK} width={150} height={150} alt="" />
      </div>
    ),
    size,
  );
}
