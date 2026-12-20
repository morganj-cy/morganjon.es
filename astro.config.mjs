// @ts-check
import { defineConfig } from "astro/config";

const NODE_ENV = process.env.NODE_ENV;

// https://astro.build/config
export default defineConfig({
  site:
    NODE_ENV === "development"
      ? "http://localhost:4321"
      : "https://morganjon.es",
});
