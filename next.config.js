/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  // Pages of the old site.
  redirects: async () => ["/blog", "/contact", "/about-us", "/store", "/texst", "/admin", "/admin2", "/admin/blogs", "/areas"].map((source) => ({ source, destination: "/", permanent: false })),
};
