import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function normalizeBasePath(pathValue: string): string {
  const withLeadingSlash = pathValue.charAt(0) === "/" ? pathValue : `/${pathValue}`;
  const trailingChar = withLeadingSlash.charAt(withLeadingSlash.length - 1);
  return trailingChar === "/" ? withLeadingSlash : `${withLeadingSlash}/`;
}

function resolveNodeEnvValue(key: string): string | undefined {
  const processLike = (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process;
  return processLike?.env?.[key];
}

function resolveViteBasePath(): string {
  const configuredBasePath = resolveNodeEnvValue("VITE_BASE_PATH");

  if (configuredBasePath) {
    return normalizeBasePath(configuredBasePath);
  }

  // Default to root path so production builds work on domains
  // where the app is served from `/` (for example, custom Pages hosts).
  return "/";
}

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  base: resolveViteBasePath()
});
