import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8080",
        changeOrigin: true,
        secure: false,
      },
      // Проксирование картинок из Minio
      // В базе хранится имя файла, мы будем запрашивать /images/имя_файла
      "/images": {
        target: "http://127.0.0.1:9000",
        changeOrigin: true,
        secure: false,
      },
    },
    port: 3000,
  },
  plugins: [react()],
});
