import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MedOps360 Hospital Operations",
    short_name: "MedOps360",
    start_url: "/?demo=1",
    display: "standalone",
    background_color: "#f5f9fb",
    theme_color: "#00867d",
    icons: [192, 512].map((n) => ({
      src: "/icon-" + n + ".png",
      sizes: n + "x" + n,
      type: "image/png",
    })),
  };
}
