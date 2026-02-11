# Frontend Design Skill

This skill provides guidelines and best practices for creating premium, modern, and accessible user interfaces.

## Core Principles

1.  **Visual Excellence**
    - Use curated, harmonious color palettes (e.g., violet/fuchsia/zinc).
    - Avoid generic bright colors; use accessible, contrast-compliant shades.
    - Implement smooth micro-interactions (hover, focus, active states).

2.  **Modern Aesthetics**
    - **Glassmorphism:** Use `bg-opacity`, `backdrop-blur`, and subtle borders.
    - **Depth:** Use layering, shadows (`shadow-xl`), and gradients to create depth.
    - **Typography:** Use modern sans-serif fonts (Inter, Geist) with varying weights for hierarchy.

3.  **Responsiveness**
    - Mobile-first approach using Tailwind's breakpoint prefixes (`sm:`, `md:`, `lg:`).
    - Fluid grids and flexbox layouts.

## Component Patterns

### Card Component
- **Container:** `rounded-2xl`, `bg-white/5`, `ring-1 ring-white/10`.
- **Hover:** `hover:scale-[1.02]`, `hover:shadow-2xl`, `transition-all duration-300`.
- **Content:** Clear hierarchy with icons, titles, and descriptive text.

### Typography
- **Headings:** `text-4xl font-bold tracking-tight`.
- **Body:** `text-lg leading-relaxed text-zinc-400`.
- **Accents:** Use gradients on text for emphasis (`bg-clip-text text-transparent`).

## Code Standards
- Use **Tailwind CSS** for all styling.
- Ensure **Dark Mode** support using `dark:` modifiers.
- Keep components small, reusable, and typed (TypeScript).

## Example Usage

```tsx
<div className="rounded-2xl bg-zinc-900/50 p-6 ring-1 ring-white/10 backdrop-blur-xl transition hover:ring-violet-500/50">
  <h3 className="text-xl font-semibold text-white">Title</h3>
  <p className="mt-2 text-zinc-400">Description text...</p>
</div>
```
