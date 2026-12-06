/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async redirects() {
    return [{ source: '/resume.html', destination: '/resume', permanent: true }];
  },
};
export default nextConfig;
