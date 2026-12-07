import { ImageResponse } from "next/og";

// Social preview (WhatsApp, Messenger, Facebook…) for every page that doesn't define its own.
export const alt = "MUDr. Miloš Barna, Ph.D. – ortopedie, informace pro pacienty";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          background: "linear-gradient(145deg, #17394e, #0e2d42)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              background: "#117c84",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 800,
            }}
          >
            MB
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>MUDr. Miloš Barna, Ph.D.</div>
            <div style={{ fontSize: 26, color: "#99d6d2", letterSpacing: 3 }}>ORTOPEDIE · INFORMACE PRO PACIENTY</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>Koleno, kyčel, rameno.</div>
          <div style={{ fontSize: 36, color: "#c7dce2" }}>Srozumitelně před operací i po ní.</div>
        </div>
      </div>
    ),
    size,
  );
}
