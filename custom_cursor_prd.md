# Custom Magnetic Cursor — PRD & One-Shot Prompt

---

## Part 1: Product Requirements Document (PRD)

### 1. Overview

A **custom magnetic cursor** system that replaces the browser's native cursor with a dual-layer, context-aware animated cursor. The cursor reacts to the type of DOM element it's near — morphing shape, size, and visual effect based on whether the user is hovering over text, CTAs, viewable media, or empty space.

### 2. Visual Design Spec

The cursor is composed of **two concentric layers**, both fixed to the viewport:

| Layer | Purpose | Default Size | Hover Size |
|-------|---------|-------------|------------|
| **Primary (inner)** | Main interaction indicator. Changes shape per state. | 12×12 px circle | Up to 100×100 px |
| **Secondary (outer)** | Trailing "ring" that lags behind for depth/parallax feel. | 32×32 px circle | 140×140 px |

#### 2.1 Cursor States

| State | Trigger | Primary Size | Shape | Fill | Border | Backdrop Effect | Label |
|-------|---------|-------------|-------|------|--------|-----------------|-------|
| `default` | Empty space / no element nearby | 12×12 | Circle | `rgba(255,255,255,0.05)` | `1px solid rgba(255,255,255,0.3)` | `invert(100%)` | None |
| `cta` | Links (`<a>`), buttons (`<button>`) | 66×66 | Circle | `rgba(255,255,255,0.05)` | `1px solid rgba(255,255,255,0.5)` | `invert(100%) brightness(1.2)` | None |
| `view` / `open` | Elements with `data-cursor="view"` or `data-cursor="open"` | 100×100 | Circle | `rgba(255,255,255,0.05)` | `1px solid rgba(255,255,255,0.5)` | `invert(100%) blur(2px) brightness(1.2)` | "View", "Open", or custom `data-cursor-text` |
| `text` | Headings (`h1`-`h6`), paragraphs, spans, list items, labels | 4×32 | Rounded bar (4px radius) | `rgba(255,255,255,0.1)` | None | `invert(100%) contrast(1.5)` | None |

#### 2.2 Secondary Ring Behaviour

| Context | Width/Height | Opacity | Border |
|---------|-------------|---------|--------|
| Default | 32×32 | 0.3 | `1.5px solid rgba(255,255,255,0.4)` |
| Any hover state | 140×140 | 0.15 | Same |

#### 2.3 Label Typography (for `view`/`open` states)

- Font size: `11px`
- Transform: `uppercase`
- Font weight: `900` (black)
- Letter spacing: `0.2em`
- Color: `black` with `text-shadow: 0 0 10px rgba(255,255,255,0.8)` for contrast against the inverted backdrop

### 3. Motion & Physics

All cursor movement uses **spring physics**, not easing curves:

| Parameter | Value |
|-----------|-------|
| Damping | 35 |
| Stiffness | 600 |
| Mass | 0.4 |

The secondary ring uses a **softer, laggier spring** to create the trailing effect:

| Parameter | Value |
|-----------|-------|
| Stiffness | 120 |
| Damping | 25 |

Label text enter/exit uses `AnimatePresence` with scale (0.5 → 1) + opacity.

### 4. Proximity Detection Logic

The cursor doesn't just detect what you're hovering directly over — it uses **proximity-based nearest-element detection**:

1. On every `mousemove`, query all `[data-cursor]`, `a`, `button`, `h1`–`h6`, `p`, `span`, `li`, `label` elements.
2. For each element, compute its bounding rect and apply a **padding zone**:
   - **Text elements** (h1–h6, p, span, li, label): `30px` padding
   - **Interactive elements** (data-cursor, a, button): `100px` padding
3. If the mouse is within any padded zone, calculate Euclidean distance to the element edge.
4. The **nearest** element wins. Its type determines the cursor state.
5. If no element is within range → revert to `default`.

### 5. Data-Attribute API

Developers can control cursor behaviour on any element using HTML attributes:

```html
<!-- Force a specific cursor state -->
<div data-cursor="view">...</div>

<!-- Custom label text -->
<div data-cursor="open" data-cursor-text="Project">...</div>
```

Default label text per state (when `data-cursor-text` is not set):
- `view` → "View"
- `open` → "Open"

### 6. Architecture (2 Files + Layout Integration)

| File | Purpose |
|------|---------|
| `components/ui/cursor-provider.tsx` | React Context provider. Stores `cursorType`, `cursorText`, `stickyElement` state. Exposes `useCursor()` hook. |
| `components/ui/magnetic-cursor.tsx` | Renders the two cursor layers. Handles `mousemove` event, proximity detection, and all Framer Motion animations. |
| `app/layout.tsx` | Wraps `<body>` children in `<CursorProvider>`. Renders `<MagneticCursor />` as a sibling to `{children}`. |

#### 6.1 Context Shape

```typescript
type CursorType = "default" | "text" | "view" | "read" | "open" | "drag" | "cta";

interface CursorContextType {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  cursorText: string;
  setCursorText: (text: string) => void;
  stickyElement: HTMLElement | null;
  setStickyElement: (element: HTMLElement | null) => void;
}
```

### 7. Global CSS Override

The native cursor is hidden globally:

```css
body, a, button, [role="button"], [data-cursor] {
  cursor: none !important;
}
```

### 8. Dependencies

- **Framer Motion** (`framer-motion`) — for `motion.div`, `useMotionValue`, `useSpring`, `AnimatePresence`
- **React** (client components: `"use client"`)
- **Next.js** (App Router layout pattern)

### 9. Important Design Decisions

- **Desktop only** — this cursor is clearly for desktop pointer interactions; you may want to conditionally disable on touch devices.
- **`backdrop-filter: invert(100%)`** — this is the signature visual trick. The cursor area inverts whatever is beneath it, making it work on both light and dark content without needing to track background colors.
- **No magnetic snapping** — despite the name "magnetic cursor", it does NOT snap/stick to elements. It only **changes state** based on proximity. The cursor itself always follows the mouse via spring physics.

---

## Part 2: One-Shot Prompt

Copy and paste the following prompt into any AI coding assistant to generate the exact cursor system:

---

> ### Prompt
>
> **Build a custom magnetic cursor system for my Next.js (App Router) project using Framer Motion and React Context. The project has a dark theme (`bg-black text-white`). Here are the exact specifications:**
>
> **Architecture — create these 3 pieces:**
>
> 1. **`components/ui/cursor-provider.tsx`** — A `"use client"` React Context provider. It stores and exposes:
>    - `cursorType`: union type of `"default" | "text" | "view" | "read" | "open" | "drag" | "cta"`, defaulting to `"default"`
>    - `cursorText`: string, defaulting to `""`
>    - `stickyElement`: `HTMLElement | null`, defaulting to `null`
>    - Setter functions for all three
>    - A `useCursor()` hook that consumes the context (throws if used outside provider)
>
> 2. **`components/ui/magnetic-cursor.tsx`** — A `"use client"` component that renders a **dual-layer cursor** fixed to the viewport at `z-index: 9999`, `pointer-events: none`:
>
>    **Primary layer** — a `motion.div` positioned via `useSpring` (config: `damping: 35, stiffness: 600, mass: 0.4`) tracking `mousemove`. It animates between these Framer Motion variants:
>    - `default`: 12×12px circle, `background: rgba(255,255,255,0.05)`, `border: 1px solid rgba(255,255,255,0.3)`, `backdrop-filter: invert(100%)`
>    - `cta`: 66×66px circle, `background: rgba(255,255,255,0.05)`, `border: 1px solid rgba(255,255,255,0.5)`, `backdrop-filter: invert(100%) brightness(1.2)`
>    - `view` (also used for `open`): 100×100px circle, same fill/border as cta, `backdrop-filter: invert(100%) blur(2px) brightness(1.2)`. Displays a label inside using `AnimatePresence` — 11px uppercase font-black tracking-[0.2em], color black with `text-shadow: 0 0 10px rgba(255,255,255,0.8)`.
>    - `text`: 4×32px rounded bar (border-radius 4px), `background: rgba(255,255,255,0.1)`, no border, `backdrop-filter: invert(100%) contrast(1.5)`
>
>    **Secondary layer** — a trailing `motion.div` ring using a softer spring (`stiffness: 120, damping: 25`). In default state: 32×32px, opacity 0.3. On any hover: 140×140px, opacity 0.15. Always has `border: 1.5px solid rgba(255,255,255,0.4)`, fully round.
>
>    **Proximity detection logic** — On every `mousemove`, query all `[data-cursor], a, button, h1-h6, p, span, li, label` elements. For each, expand its bounding rect by a padding zone (30px for text elements like h1-h6/p/span/li/label, 100px for interactive elements). Find the nearest element within range by Euclidean distance to the element edge. Map element type to cursor state: `a`/`button` → `cta`, `h1-h6`/`p`/`span`/`li`/`label` → `text`, `data-cursor` attribute value → that value. Elements with `data-cursor-text` attribute set the label text. Default labels: `view` → "View", `open` → "Open". If no element is within range, revert to `default`.
>
>    **Global CSS** injected via `<style jsx global>`: hide native cursor on `body, a, button, [role="button"], [data-cursor]` with `cursor: none !important`.
>
> 3. **Layout integration** — In `app/layout.tsx`, wrap `{children}` in `<CursorProvider>`. Render `<MagneticCursor />` as a sibling to `{children}` inside the provider.
>
> **Data-attribute API for consumers:**
> ```html
> <div data-cursor="view">Hover to see "View" label</div>
> <div data-cursor="open" data-cursor-text="Project">Custom label</div>
> ```
>
> **Dependencies:** `framer-motion`. No other libraries needed.
>
> Generate the complete code for all files. Use TypeScript. Use Tailwind CSS utility classes for layout (flexbox centering, pointer-events, z-index, positioning). Make sure the spring transitions feel smooth and premium — no jerky or linear movement.
