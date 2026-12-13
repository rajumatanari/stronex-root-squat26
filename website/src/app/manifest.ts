import type { MetadataRoute } from "next";
import { envPublik } from "@/config/env";

export default function manifest(): MetadataRoute.Manifest {
  const app = envPublik.NEXT_PUBLIC_APP_NAME;
  return {
    name: app,
    short_name: app,
    description: `${app} — One Platform. Every Transaction. POS & manajemen bisnis untuk toko, kafe, dan multi-outlet.`,
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#2563EB",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
