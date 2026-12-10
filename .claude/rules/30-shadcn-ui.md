# 30 · shadcn/ui Customization Policy

- **MUST** add base components via shadcn CLI/MCP into `src/components/ui/`.
- **MUST** annotate any direct modification to generated shadcn files with a `// customized:` comment.
  - *Why:* Keeps future upgrades traceable.
- **MUST** place composite/domain UI primitives (e.g., `ShaderModeSwitch`, `SculptCard`) in `src/components/ui-custom/`.
- **MUST** preserve Radix keyboard navigation, focus traps, and ARIA roles when restyling.
