import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CreativeZefa",
    short_name: "CreativeZefa",
    description:
      "Manual Vector Tracing, Commercial Embroidery Digitizing, Custom 3D Branding & High-Speed Web Development.",
    start_url: "/",
    display: "standalone",
    background_color: "#111315",
    theme_color: "#3C9E61",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/Main-craetivezefa-logo/creativezefa.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
