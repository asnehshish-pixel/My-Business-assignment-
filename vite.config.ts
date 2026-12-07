import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// This wrapper supplies the TanStack Start, React, Tailwind and route-generation
// plugins used by the original Lovable project. Keep configuration minimal to
// avoid registering duplicate plugins.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
