export default {
	"**/*.ts?(x)": [
		() => "tsc -p tsconfig.json --noEmit",
		"oxlint --deny-warnings",
		"vitest related --run",
	],
	"*": "oxfmt --no-error-on-unmatched-pattern",
};
