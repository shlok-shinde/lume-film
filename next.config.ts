import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// This machine's own Wi-Fi/LAN addresses, so a phone can open the dev server at http://192.168.x.x:3000.
// Without them Next blocks the phone's dev connection and the page never hydrates (no clicks, no video).
const lanHosts = Object.values(networkInterfaces())
  .flat()
  .filter((a) => a && a.family === "IPv4" && !a.internal)
  .map((a) => a!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: lanHosts,
  devIndicators: false, // no floating Next.js badge in development (errors still show)
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
        port: "",
        pathname: "/**",
      },
    ],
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
