/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) n'accepte que <img> */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// Image d'aperçu affichée quand on partage le lien (WhatsApp, LinkedIn, Facebook…)
export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [avatar, elmontRegular, elmontMedium] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/og-avatar.jpg"), "base64"),
    readFile(join(process.cwd(), "src/fonts/elmont-regular.ttf")),
    readFile(join(process.cwd(), "src/fonts/elmont-medium.ttf")),
  ]);
  const lines = profile.bannerText.split("\n");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 70px",
          fontFamily: "Elmont",
          background: "linear-gradient(100deg, #0a524e 0%, #2f7a6e 34%, #c9d6cf 66%, #efe9e3 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: 440 }}>
          <img
            alt=""
            src={`data:image/jpeg;base64,${avatar}`}
            width={220}
            height={220}
            style={{ borderRadius: 999, border: "8px solid white" }}
          />
          <div style={{ marginTop: 28, fontSize: 46, fontWeight: 500, color: "white" }}>{profile.name}</div>
          <div style={{ marginTop: 6, fontSize: 27, color: "rgba(255,255,255,0.88)" }}>{profile.headline}</div>
          <div style={{ marginTop: 4, fontSize: 27, color: "rgba(255,255,255,0.88)" }}>{profile.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: 56, lineHeight: 1.1, color: "#0a524e" }}>
            {lines.map((line, i) => (
              <div key={i} style={{ display: "flex" }}>
                {line.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, j) =>
                  part.startsWith("*") ? (
                    <span key={j} style={{ color: "#ef7133" }}>
                      {part.slice(1, -1)}
                    </span>
                  ) : (
                    <span key={j} style={{ whiteSpace: "pre" }}>
                      {part}
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 40, fontWeight: 500, color: "#121212", letterSpacing: 2 }}>
            ROGER<span style={{ color: "#ef7133" }}>.</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Elmont", data: elmontRegular, weight: 400 },
        { name: "Elmont", data: elmontMedium, weight: 500 },
      ],
    },
  );
}
