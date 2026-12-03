import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  server: {
    proxy: {
      // BFF Quarkus
      "/api": {
        target: "http://localhost:8080",
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq, req) => {
            console.log(`→ ${req.method} ${req.url}`);
            console.log("  cookie:", req.headers.cookie ?? "(nenhum)");
          });

          proxy.on("proxyRes", (proxyRes, req) => {
            console.log(`← ${proxyRes.statusCode} ${req.method} ${req.url}`);
            const setCookie = proxyRes.headers["set-cookie"];
            if (setCookie) console.log("  set-cookie:", setCookie);
          });

          proxy.on("error", (err, req) => {
            console.error(`✖ ${req.method} ${req.url}:`, err.message);
          });
        },
      },
      "/daytrader": {
        target: "http://localhost:9082", // Liberty (confira a porta no server.xml)
        autoRewrite: true, // reescreve o host/porta do header Location nos redirects do legado
      },
    },
  },
});
