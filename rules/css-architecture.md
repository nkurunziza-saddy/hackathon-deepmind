---
meta.contentType: Reference
---

# CSS architecture & centralization rules

This document details the three primary CSS files governing `@inklu/docs` and mandates how to use them. It outlines structural constraints designed to prevent fragmented styling across the application.

The `@inklu/docs` package strictly enforces a centralized CSS architecture to maintain visual consistency and prevent “className haul” (the scattering of disjointed styling utilities across markup).

## 1. The three pillars of styling
All styling must adhere to the three foundational CSS files. Do **not** use manual Tailwind utility classes for macro-properties:

### `layout.css`
- **Purpose**: Controls structural layout, dimensions, and macro-spacing.
- **Enforcement**: Margins, paddings, z-indexes, and maximum widths must be governed by variables here.
- **Example Usage in CSS**:
  ```css
  /* Good: Using layout variables to maintain global consistency */
  .my-container {
    padding-inline: var(--layout-padding);
    max-width: var(--layout-max-width);
    margin-block-end: var(--layout-section-gap);
  }
  ```

### `styles.css` (Theme)
- **Purpose**: Owns the color palette, semantic colors, and design tokens (like border radius and ring offsets).
- **Enforcement**: Never hardcode hex codes or arbitrary colors. Always use semantic Tailwind variables.
- **Example**:
  ```tsx
  // ❌ Bad: Hardcoded colors that break Dark Mode
  <div className="bg-[#f4f4f5] text-gray-900 border-[#e5e7eb]">...</div>

  // ✅ Good: Semantic colors that adapt natively
  <div className="bg-secondary text-foreground border-border">...</div>
  ```

### `typeset.css`
- **Purpose**: Controls the rhythm, typography, and micro-spacing of all text and rich content.
- **Enforcement**: Any markdown, text, or documentation content must be wrapped in `.typeset` or `.typeset-docs`.
- **Rhythm Rules**: Elements inside `.typeset` (like `p`, `h1`, `h2`, `section`) automatically receive vertical rhythm spacing based on the `--typeset-flow` variable.

## 2. No custom overhauls (CSS combinators over class names)
If a specific page or component needs different spacing, do not apply a hacky utility class to it.

### ❌ Incorrect: className haul
Adding manual layout overrides everywhere makes the UI disjointed and impossible to maintain globally.
```tsx
export function MyDocsPage() {
  return (
    <div>
      {/* ❌ Bad: Forcing spacing with manual margins */}
      <section className="mt-8 mb-12">
        <DocsHeader title="Intro" />
      </section>
      <section className="mt-12 mb-12">
        <DocsOverview />
      </section>
    </div>
  )
}
```

### ✅ Correct: centralized CSS combinators
If two sections need spacing, let `typeset.css` handle it systemically via the CSS combinator selector `section + section`.

```tsx
export function MyDocsPage() {
  return (
    <div className="typeset-docs">
      {/* ✅ Good: No manual margins. Spacing is strictly controlled by typeset.css */}
      <DocsHeader title="Intro" />
      <DocsOverview />
    </div>
  )
}
```
**In `typeset.css`:**
```css
/* Centralized rule guaranteeing exact rhythm between sections globally */
&:where(section + section) {
  margin-block-start: calc(var(--typeset-flow) * 2.5);
}
```
