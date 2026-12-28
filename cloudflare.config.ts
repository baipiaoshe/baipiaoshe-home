import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "baipiaoshe-home",
		compatibilityDate: "2026-06-01",
		entrypoint: "src/worker.js",
		domains: ["baipiaoshe.xyz", "www.baipiaoshe.xyz"],
		workersDev: true,
		observability: {
			logs: {
				enabled: true,
			},
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
		env: {
			DB: bindings.d1({
				name: "baipiaoshe-home",
				id: "71d96b0c-47ad-4c63-bf92-13847127be98",
			}),
			ASSETS: bindings.assets(),
		},
	},
});
