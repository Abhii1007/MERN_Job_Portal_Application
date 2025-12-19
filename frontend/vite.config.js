import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: "jsx", // ensure JSX is parsed
    include: /src\/.*\.jsx?$/,
  },
});
