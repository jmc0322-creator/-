import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 정적 사이트로 내보내 Vercel·GitHub Pages·Netlify 어디에나 그대로 배포할 수 있게 합니다.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
