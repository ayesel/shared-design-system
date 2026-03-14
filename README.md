# Shared Design System

Cross-platform design system with shared tokens, React (web) and React Native components, documented in Storybook.

## Quick Start

```bash
npm install
npm run storybook    # Opens Storybook at localhost:6006
```

## Structure

- `src/tokens/` — W3C DTCG design tokens (colors, spacing, typography, etc.)
- `src/primitives/` — TypeScript constants derived from tokens
- `src/components/web/` — React web components
- `src/components/native/` — React Native components
- `src/components/shared/` — Platform-agnostic hooks, utils, types

## Using in a project

```bash
npm install @ayesel/shared-design-system
```

```tsx
// Web
import { Button } from '@ayesel/shared-design-system/web';

// Native
import { Button } from '@ayesel/shared-design-system/native';

// Tokens
import { colors, spacing } from '@ayesel/shared-design-system';
```

## PDX Integration

This design system is managed by the PDX Design Framework:
- Relay generates component specs → stories are auto-created here
- Kai checks this library before designing new components
- Sage verifies implementations against specs
- Design tokens flow from Figma → this repo → all projects

## Storybook MCP

When Storybook is running, connect Claude Code:
```bash
claude mcp add storybook-mcp --transport http http://localhost:6006/mcp --scope project
```

## License

MIT
