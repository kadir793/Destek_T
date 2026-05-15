// postcss.config.mjs
export default {
  plugins: {
    '@tailwindcss/postcss': {}, // Hata veren kısım burasıydı
    'autoprefixer': {},
  },
}