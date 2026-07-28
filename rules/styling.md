---
meta.contentType: Reference
---

# Styling & component rules

This guide details exactly how to apply styles using `@inklu/docs` components without resorting to class name hauls. It establishes the baseline expectation for building consistent interfaces within the system.

To guarantee a highly controlled and premium User Interface, we enforce strict rules regarding how styling is applied to elements.

## 1. Avoid class name hauls
A “className haul” is the practice of stacking massive amounts of Tailwind utility classes onto elements to force them into a specific look. **This is strictly prohibited.**

### ❌ Incorrect
```tsx
// ❌ Bad: A maintenance nightmare that violates the centralized theme
<div className="mt-8 mb-4 px-6 py-2 bg-gray-100 text-gray-900 rounded-lg shadow-sm border border-gray-200">
  Alert Message
</div>
```

### ✅ Correct
Rely on predefined UI Components and the centralized `.typeset` engine.
```tsx
// ✅ Good: Semantic, centralized, and adheres to Dark Mode natively
import { Callout } from "@inklu/docs";

<Callout type="warning">
  Alert Message
</Callout>
```

## 2. Leverage component variants
When a UI element needs to look different, do not manually override its styling with utility classes. Expose a `variant` or `size` prop on the component.

### ❌ Incorrect
```tsx
// ❌ Bad: Forcing a custom appearance manually
<Button className="bg-red-500 hover:bg-red-600 text-white shadow-none">
  Delete
</Button>
```

### ✅ Correct
```tsx
// ✅ Good: Utilizing internal definitions (cva / variants)
<Button variant="destructive">
  Delete
</Button>
```

## 3. UI consistency first
Before styling a new element, check if an existing component serves the same purpose. Use standard HTML tags (like `h2` or `p`) instead of `div`s whenever possible so that `typeset.css` applies the correct rhythm margins automatically.

### ❌ Incorrect
```tsx
// ❌ Bad: Manually forcing a spacing gap between two paragraphs
<div>
  <p>First paragraph.</p>
  <div className="mt-6" /> {/* Spacing hack */}
  <p>Second paragraph.</p>
</div>
```

### ✅ Correct
```tsx
// ✅ Good: Standard HTML tags automatically receive `typeset-flow` margins
<div className="typeset">
  <p>First paragraph.</p>
  <p>Second paragraph.</p>
</div>
```

## 4. Next.js App Router & bundling (`tsup`) rules
Because `@inklu/docs` exports everything from a unified `src/index.ts` file bundled via `tsup`, the entire bundle's boundary classification is dictated by `index.ts`.

- If the bundle contains components that rely on Client Hooks (`useState`, `useEffect`), the entry point **must** contain `"use client"` at the top. 
- Failure to maintain this rule will cause the Next.js bundler to parse the single `dist/index.mjs` file as a Server Component and crash when it encounters the hooks.

### ✅ Correct index pattern
```ts
// packages/docs/src/index.ts
"use client";

export * from "./components/ui/button";
export * from "./components/layout/site-layout";
```
