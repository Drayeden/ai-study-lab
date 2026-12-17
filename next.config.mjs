/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // mammoth 는 브라우저에서 동적 import 하므로 서버 번들에서 제외합니다.
  serverExternalPackages: ['mammoth'],
};

export default nextConfig;
