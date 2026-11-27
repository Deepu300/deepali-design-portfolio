/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    // Old case-study URLs now open the matching project page on the home page (v18 layout).
    const to = (id) => `/#${id}`;
    return [
      { source: "/tool-properties-panel.html", destination: to("adobe"), permanent: false },
      { source: "/work/rethink-ai-shapes", destination: to("adobe"), permanent: false },
      { source: "/work/rethink-ai-shapes/", destination: to("adobe"), permanent: false },
      { source: "/gesture-authentication.html", destination: to("gesture"), permanent: false },
      { source: "/work/gesture-based-authentication", destination: to("gesture"), permanent: false },
      { source: "/work/gesture-based-authentication/", destination: to("gesture"), permanent: false },
      { source: "/work/haptic-wallpapers", destination: to("haptic"), permanent: false },
      { source: "/work/soundscape-navigation", destination: to("sound"), permanent: false },
    ];
  },
};

export default nextConfig;
