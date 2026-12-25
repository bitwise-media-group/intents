// Copyright 2026 BitWise Media Group Ltd
// SPDX-License-Identifier: MIT
//
// Repo-local prose lint config: extends the toolchain house rules
// (.mise/.eslint-prose.config.mjs) rather than copying them, so house rule
// changes still flow in; prose.sh prefers this file over the house one.
// Only the deltas below are repo-specific.
import house from "./.mise/.eslint-prose.config.mjs";

export default [
  ...house,
  // Intent files and the template carry YAML front matter (with a title:
  // that is the issue title, not a second H1) and a "[<project>]" prefix
  // on the H1 that is literal text, not a link label.
  {
    files: ["intents/**/*.md", "templates/**/*.md"],
    languageOptions: { frontmatter: "yaml" },
    rules: {
      "markdown/no-missing-label-refs": ["error", { allowLabels: ["patchy", "skills"] }],
      "markdown/no-multiple-h1": ["error", { frontmatterTitle: "" }],
    },
  },
];
