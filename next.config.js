/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Vercel автоматически оптимизирует изображения
    unoptimized: false,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Оптимизация для Telegram Mini App
  experimental: {
    // optimizeCss: true, // Отключено из-за проблем с зависимостями
  },
  // Vercel автоматически определяет Next.js и использует оптимальные настройки
}

module.exports = nextConfig

