import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Griffin Partner Hub",
    short_name: "Griffin Hub",
    description:
      "The official Griffin Coffee Partner Hub for sharing, discovering, and connecting people with Griffin Coffee.",
    start_url: "/",
    id: "/",
    scope: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#111111",
    orientation: "portrait",
    icons: [
  {
    src: "/icons/icon-192.png",
    sizes: "192x192",
    type: "image/png",
  },
  {
    src: "/icons/icon-512.png",
    sizes: "512x512",
    type: "image/png",
  },
],
  };
  
}