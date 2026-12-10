# README diagrams

The root README uses PNG exports so the same diagrams display on GitHub and PyPI.
Edit the Mermaid sources and regenerate the images instead of editing the PNGs.

- `check-content.mmd` and `generate-responses.mmd` adapt the integration flows
  introduced by Tim Gasser in PR #2611 to the README's integration headings.
- `gateway-system-context.png` is exported directly from the **System Context**
  Mermaid block in `docs/run-rails/using-gateway/architecture/index.mdx`.
  The export preserves the layout and labels and highlights the gateway. The architecture page remains its source of truth.
- The original `../guardrails-check-mode.png` and `../guardrails-proxy-mode.png`
  are intentionally retained as design references. They are no longer embedded
  because their mode labels and combined API coverage do not match the README.

With Mermaid CLI 11.15.0 (`@mermaid-js/mermaid-cli`) installed, run from the
repository root:

```sh
node docs/_static/images/readme/render.mjs
```

Commit source changes and regenerated PNGs together. Rendering is an authoring
step, not a package-build requirement. The generated images use the shared
`mermaid-config.json` style; no live diagram-rendering service is required.
