/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Añade estas líneas para desactivar la optimización de imágenes
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig