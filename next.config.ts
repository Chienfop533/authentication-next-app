import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname, // Chỉ rõ rằng root là thư mục hiện tại
  },
};

export default nextConfig;
