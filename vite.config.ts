import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Allow overriding base path via env for different hosts (Render vs GitHub Pages)
const BASE_PATH = process.env.VITE_BASE_PATH ?? "/menutech/";

export default defineConfig({
	base: BASE_PATH,
	plugins: [
		react(),
		runtimeErrorOverlay(),
		...(process.env.NODE_ENV !== "production" &&
		process.env.REPL_ID !== undefined
			? [
				await import("@replit/vite-plugin-cartographer").then((m) =>
					m.cartographer(),
				),
			]
			: []),
	],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "client", "src"),
			"@shared": path.resolve(__dirname, "shared"),
			"@assets": path.resolve(__dirname, "attached_assets"),
		},
	},
	root: path.resolve(__dirname, "client"),
	build: {
		outDir: path.resolve(__dirname, "dist"),
		emptyOutDir: true,
	},
	server: {
		fs: {
			strict: true,
			deny: ["**/.*"],
		},
	},
});
