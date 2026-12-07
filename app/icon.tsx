import { ImageResponse } from "next/og";

// Browser tab icon: the "MB" tile from the header.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: "#123247",
          color: "white",
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        MB
      </div>
    ),
    size,
  );
}
