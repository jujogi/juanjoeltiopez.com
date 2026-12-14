/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Optimización de imágenes
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 días
  },

  allowedDevOrigins: ['192.168.1.5'],

  // Compresión
  compress: true,

  // Redirecciones permanentes (301) para mantener SEO
  async redirects() {
    return [
      // Redirección de index.html a homepage
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      // "Agua de grifo" pasó a "agua de la llave" (español de Colombia)
      {
        source: "/blog/osmosis-inversa-vs-agua-grifo",
        destination: "/blog/osmosis-inversa-vs-agua-de-la-llave",
        permanent: true,
      },
      // El tema "Aquascaping" pasó a llamarse "Paisajismo acuático"
      {
        source: "/blog/categoria/aquascaping",
        destination: "/blog/categoria/paisajismo-acuatico",
        permanent: true,
      },
      // La página de guías se eliminó: el contenido vive en el blog
      {
        source: "/guias",
        destination: "/blog",
        permanent: true,
      },
      // Tienda temporalmente desactivada
      {
        source: "/tienda/:slug*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/tienda",
        destination: "/",
        permanent: false,
      },
      {
        source: "/shop/:slug*",
        destination: "/",
        permanent: false,
      },
      // Redirecciones con .html
      {
        source: "/pez-betta.html",
        destination: "/blog/cuidado-pez-betta",
        permanent: true,
      },
      {
        source: "/mantenimientos.html",
        destination: "/blog/mantenimiento-acuario-rutina",
        permanent: true,
      },
      {
        source: "/acuario-plantado.html",
        destination: "/blog/plantas-naturales-acuario",
        permanent: true,
      },
      {
        source: "/videos.html",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/gambario-caridinas.html",
        destination: "/blog/caridinas-gambario-montaje",
        permanent: true,
      },
      {
        source: "/gambitas.html",
        destination: "/blog/gambitas-acuario-cuidados",
        permanent: true,
      },
      // Redirecciones sin .html (por si acaso)
      {
        source: "/pez-betta",
        destination: "/blog/cuidado-pez-betta",
        permanent: true,
      },
      {
        source: "/mantenimientos",
        destination: "/blog/mantenimiento-acuario-rutina",
        permanent: true,
      },
      {
        source: "/acuario-plantado",
        destination: "/blog/plantas-naturales-acuario",
        permanent: true,
      },
      {
        source: "/videos",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/gambario-caridinas",
        destination: "/blog/caridinas-gambario-montaje",
        permanent: true,
      },
      {
        source: "/gambitas",
        destination: "/blog/gambitas-acuario-cuidados",
        permanent: true,
      },
    ];
  },

  // Headers de seguridad y performance
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      // Cache estático agresivo para assets
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // /_next/static ya recibe "immutable" de Next.js en producción.
      // Definirlo aquí también lo aplicaba en desarrollo y el navegador ejecutaba código viejo.
    ];
  },

  // Configuración de producción
  poweredByHeader: false,
  generateEtags: true,
};

module.exports = nextConfig;
