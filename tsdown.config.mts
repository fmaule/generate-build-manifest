import { defineConfig } from "tsdown";

export default defineConfig({
  // GitHub Actions run the committed `dist/` directly with no `node_modules`
  // present, so the action must be a fully self-contained bundle (the same
  // guarantee `ncc` gave before the migration). tsdown is a library bundler
  // and externalizes everything listed in package.json `dependencies` by
  // default, which leaves bare `require("@actions/core")` calls that fail at
  // runtime with MODULE_NOT_FOUND. Inlining all runtime deps fixes that.
  noExternal: [/.*/],
});
