import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nurten Osmanova — 3D Portfolio",
    short_name: "Nurten 3D",
    description:
      "3D Character Design, 3D Modeling, and Applied Mathematics & Cybernetics portfolio.",
    start_url: "/en",
    display: "standalone",
    background_color: "oklch(0.13 0.015 265)",
    theme_color: "oklch(0.68 0.21 295)",
  };
}
