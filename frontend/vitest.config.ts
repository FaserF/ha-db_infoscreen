import { defineConfig } from "vitest/config";
import { haRepoMetaPlugin } from "./shared/vite-repo-meta.ts";

export default defineConfig({
  plugins: [haRepoMetaPlugin()],
  test: {
    environment: "happy-dom",
  },
});
