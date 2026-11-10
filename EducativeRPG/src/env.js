import { defineEnvVars } from "@sveltejs/kit/env";

// for some reason sveltekit3 makes accessing env a lot harder, probably for security reasons
export const variables = defineEnvVars({
    DB: {}
});