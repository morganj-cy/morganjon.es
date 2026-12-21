import { defineConfig, fontProviders } from "astro/config";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import sitemap from "@astrojs/sitemap";

const NODE_ENV = process.env.NODE_ENV;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const stylesPath = join(__dirname, "src/styles");

export default defineConfig({
  integrations: [sitemap()],

  site:
    NODE_ENV === "development"
      ? "http://localhost:4321"
      : "https://morganjon.es",
  trailingSlash: "never",

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "${stylesPath}/vars" as *;`,
        },
      },
    },
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: "Instrument Serif",
      cssVariable: "--font-instrument-serif",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: [
              "./src/assets/third-party/fonts/instrument-serif/InstrumentSerif-Regular.woff2",
            ],
          },
          {
            weight: 400,
            style: "italic",
            src: [
              "./src/assets/third-party/fonts/instrument-serif/InstrumentSerif-Italic.woff2",
            ],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Instrument Sans",
      cssVariable: "--font-instrument-sans",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            weight: "400 700",
            stretch: "75% 100%",
            style: "normal",
            src: [
              "./src/assets/third-party/fonts/instrument-sans/InstrumentSans-Variable.woff2",
            ],
          },
          {
            weight: "400 700",
            stretch: "75% 100%",
            style: "italic",
            src: [
              "./src/assets/third-party/fonts/instrument-sans/InstrumentSans-Italic-Variable.woff2",
            ],
          },
        ],
      },
    },
  ],
});
