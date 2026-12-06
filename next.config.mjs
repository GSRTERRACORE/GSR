/** @type {import('next').NextConfig} */

// The live project site is https://gsrterracore.github.io/GSR/.
// GitHub Actions can override this with an empty value for a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/GSR";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
