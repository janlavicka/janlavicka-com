import { bindings, defineConfig, exports } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "janlavicka-com",
		compatibilityDate: "2025-09-15",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/worker.ts",
		placement: {
			mode: "smart",
		},
		observability: {
			enabled: true,
			headSamplingRate: 1,
		},
		domains: [
			"janlavicka.com",
		],
		env: {
			VITE_APP_URL: bindings.text("https://janlavicka.com"),
			VITE_POSTHOG_API_KEY: bindings.text("phc_NZ1qhoMgIUK1c1ZoMmEtkaoq6k2VdXbZmsMW8zdpKQs"),
			VITE_GA_MEASUREMENT_ID: bindings.text("G-4EMR9KF69M"),
			CLAP_COUNTER: bindings.durableObject({
				/**
				 * cf migrate: `CLAP_COUNTER` binds to `ClapCounterDurableObject`, which this Worker exports. Use `exports.ClapCounterDurableObject` from `cloudflare:workers` (or `ctx.exports.ClapCounterDurableObject`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `CLAP_COUNTER` from `worker.env`. `exports` needs a `compatibilityDate` of `2025-11-17` or later, or the `enable_ctx_exports` compatibility flag.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "janlavicka-com",
				exportName: "ClapCounterDurableObject",
			}),
		},
		exports: {
			ClapCounterDurableObject: exports.durableObject({
				storage: "legacy-kv",
			}),
		},
	},
});
