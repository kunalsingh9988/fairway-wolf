/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/products/energy-in-a-strip",
        destination: "/energy-strips",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
