# Styling Guidelines & Foundations

## 🏗️ Structure
The `styles/` directory contains the core styling foundations for the application.

- **`globals.css`**: The main entry point. Imports Tailwind, base layers, third-party libraries, and our custom stylesheets (`theme.css`, `typeset.css`).
- **`theme.css`**: Defines CSS variables for our color system (light and dark mode), radiuses, and fonts via Tailwind V4's `@theme inline` block.
- **`typeset.css`**: Provides a beautiful, typography-focused foundation (`.typeset`) designed to format rich text content reliably and consistently, dependent on the main `theme.css`.

## 📜 Rules & Foundations
1. **Never hardcode hex/rgb colors in components**. Always use theme variables (e.g., `bg-primary`, `text-muted-foreground`, etc.).
2. **Typography strictly follows `typeset.css`** for long-form content. Wrap content in a `.typeset` class to magically style paragraphs, headings, blockquotes, and lists.
3. **Use Oklch** for all color definitions in `theme.css` to ensure vibrant, perceptive-uniform color scaling.
4. **Dark Mode** is handled via the `.dark` class. Any new custom colors must be defined in both `:root` and `.dark` blocks inside `theme.css`.

## 🔗 Wiring & Consistency
- `typeset.css` relies gracefully on `--font-heading` and `--font-mono` which are strictly defined in our central `theme.css`. This ensures that changing the font in `theme.css` will immediately reflect across the entire UI and typeset components.
- The Tailwind v4 `@theme inline` allows seamless integration of our CSS variables (`var(--...)`) with Tailwind's utility classes. By organizing our code cleanly into separate domains (`theme.css` vs `typeset.css`), we maintain a highly maintainable style guide.
