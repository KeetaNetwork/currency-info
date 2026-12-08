import { defineConfig } from 'tsdown';
import { generateFlagsFile } from './scripts/generate-flags-file.ts';
import Raw from "unplugin-raw/rollup";
import path from "node:path";
import fs from "node:fs";

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const FLAGS_DIR = path.join(__dirname, "src", "data", "flags");

function genFlagsPlugin() {
	return {
		name: "gen-flags",
		async buildStart() {
			for (const f of fs.readdirSync(FLAGS_DIR)) {
				if (f.endsWith(".svg")) {
					this.addWatchFile(path.join(FLAGS_DIR, f));
				}
			}
			await generateFlagsFile();
		},
	};
}

export default defineConfig({
	entry: ['./src/index.ts', './src/flags.ts'],
	platform: "neutral",
	clean: true,
	format: ['esm', 'cjs'],
	minify: true,
	dts: true,
	outDir: './dist',
	copy: [
		{ from: 'src/data/flags/flags.css', to: 'dist/flags.css' },
		...fs.readdirSync(FLAGS_DIR).filter(f => f.endsWith(".svg")).map(f => ({ from: path.join(FLAGS_DIR, f), to: path.join("dist", "flags", f) })),
	],
	plugins: [
		genFlagsPlugin(),
		Raw({ include: ["**/*.svg"] }),
	],
	outputOptions: {
		chunkFileNames: 'chunks/[name].[hash].js',
	}
});
