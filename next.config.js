const redirects = [
  { source: "/index.html", destination: "/", permanent: true },
  { source: "/nos-services.html", destination: "/nos-services", permanent: true },
  { source: "/reparation-diagnostic.html", destination: "/reparation-diagnostic", permanent: true },
  { source: "/devis-tarifs.html", destination: "/devis-tarifs", permanent: true },
  { source: "/le-garage.html", destination: "/le-garage", permanent: true },
  { source: "/blog.html", destination: "/blog", permanent: true },
  { source: "/blog-article.html", destination: "/blog-article", permanent: true },
  { source: "/blog/controle-technique-2026.html", destination: "/blog-article", permanent: true },
  { source: "/contact.html", destination: "/contact", permanent: true },
  { source: "/mentions-legales.html", destination: "/mentions-legales", permanent: true },
  { source: "/politique-confidentialite.html", destination: "/politique-confidentialite", permanent: true },
  { source: "/404.html", destination: "/404", permanent: true }
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: __dirname
  },
  async redirects() {
    return redirects;
  }
};

module.exports = nextConfig;
