/// <reference types="vitest/config" />
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/dcnmonitoring/" : "/",
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
