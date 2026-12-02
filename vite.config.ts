import { createLogger, defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

import { checkEnv } from "./env.config.ts";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const { errors } = checkEnv(loadEnv(mode, process.cwd(), "VITE_"));
  if (errors.length > 0) {
    const message = `Invalid environment variables:\n  - ${errors.join("\n  - ")}`;
    if (command === "build") throw new Error(message);
    createLogger().warn(message);
  }
  return {
    plugins: [tailwindcss()],
  };
});
