import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Masque le badge « N » de Next.js en mode développement
  devIndicators: false,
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
