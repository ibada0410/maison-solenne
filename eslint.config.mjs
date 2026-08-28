import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      /**
       * We set state inside a few effects on purpose: one-time "has mounted"
       * flags and pointer/viewport capability checks that can only run in the
       * browser. These are legitimate synchronisations with an external system,
       * so treat the rule as advisory rather than blocking.
       */
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
