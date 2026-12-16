import type { NextConfig } from "next";

/**
 * GitHub Pages 배포용.
 * - output: "export" → `npm run build` 하면 `out/` 폴더에 정적 파일(HTML/JS/CSS)만 만든다.
 * - 사이트는 커스텀 도메인 https://makecirclerock.com/ 의 루트에서 열리므로 basePath는 쓰지 않는다.
 *   (도메인은 저장소 Settings → Pages → Custom domain에서 연결한다.)
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true, // /shelf → /shelf/index.html 로 바로 연결
  images: { unoptimized: true }, // 정적 내보내기에선 이미지 최적화 서버가 없다
};

export default nextConfig;
