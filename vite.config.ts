import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// 1. УКАЖИ ТОЧНОЕ ИМЯ РЕПОЗИТОРИЯ (без слэшей)
const REPO_NAME = "partition-frontend";

// Логика: при деплое (production) путь будет /partition-frontend/,
// а локально (npm run dev) просто /
const BASE_PATH =
  process.env.NODE_ENV === "production" ? `/${REPO_NAME}/` : "/";

export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8080", // Твой локальный Go
        changeOrigin: true,
        secure: false,
      },
      "/images": {
        target: "http://127.0.0.1:9000", // Твой Minio
        changeOrigin: true,
        secure: false,
      },
    },
    port: 3000,
    host: true, // Позволяет открывать по IP (нужно для след. этапов лабы)
  },

  base: BASE_PATH,

  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: true, // Включаем PWA даже в режиме разработки
      },
      // Важно для GitHub Pages
      base: BASE_PATH,
      manifest: {
        name: "SoundGuard Calc",
        short_name: "SoundGuard",
        description: "Калькулятор звукоизоляции",
        // start_url должен вести на базовый путь
        start_url: BASE_PATH,
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#0d6efd", // Цвет Bootstrap primary
        orientation: "portrait-primary",
        icons: [
          {
            src: "pwa-192x192.png", // Убедись, что файлы так называются в папке public
            type: "image/png",
            sizes: "192x192",
          },
          {
            src: "pwa-512x512.png",
            type: "image/png",
            sizes: "512x512",
          },
          // Maskable иконка (нужна для Android)
          {
            src: "pwa-512x512.png",
            type: "image/png",
            sizes: "512x512",
            purpose: "maskable",
          },
        ],
        // Скриншоты для устранения предупреждения
        screenshots: [
          {
            src: "pwa-512x512.png", // Пока используем иконку как заглушку скриншота
            sizes: "512x512",
            type: "image/png",
            form_factor: "wide",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            form_factor: "narrow",
          },
        ],
      },
    }),
  ],
});
