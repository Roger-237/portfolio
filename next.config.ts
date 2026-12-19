import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Masque le badge « N » de Next.js en mode développement
  devIndicators: false,
  images: {
    // 90 : qualité des captures 4K sur les pages projet
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
