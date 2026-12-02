import { ImageResponse } from "next/og";

export function GET(req: Request) {
  const n = Number(new URL(req.url).searchParams.get("aps"));
  const aps = Number.isInteger(n) && n >= 0 && n <= 42 ? n : 0;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#12234B", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 40, color: "#C9D2F0" }}>My matric APS</div>
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 260, fontWeight: 700, lineHeight: 1 }}>{aps}<span style={{ fontSize: 80, color: "#FF8A3D", marginLeft: 20, marginBottom: 30 }}>/ 42</span></div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 30 }}>Matric Map: work out yours</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
