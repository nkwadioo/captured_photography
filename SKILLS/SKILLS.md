# Captured Photography — Frontend Skill Guide

This is the master skill document for the Captured Photography Studio web app.
It combines the Design Brief (from the intake process) with the Frontend Skill Generator
to produce a precise, reusable instruction set for building every UI component in this project.

## Reference Guides

- Design Intake Process: #[[file:FE-SKILL-BRIEF.md]]
- Skill Generator Rules: #[[file:FE-SKILL-GEN.md]]

---

## Design Brief

### A — Project
- Type: Portfolio, E-commerce (bookings/quotations), Landing page
- Purpose: Showcase the studio's photography work across life milestones
  (baby showers, newborns, first steps, graduations, weddings, family sessions).
  Clients should feel warmth and trust, browse the portfolio, make bookings,
  and request quotations for upcoming sessions.
- Audience: General consumers, Families, Luxury / high-end

### B — Aesthetic
- Tone: Warm, Calm, Ethereal, Luxurious
- Archetype blend:
    - 13. Nature Distilled — 50%
    - 5.  Editorial / Magazine — 30%
    - 7.  Resonant Stark — 20%
    - Total: 100%
- Theme: Light
- Colours: Warm cream #FAF7F2, soft taupe #C9B99A, deep charcoal #2C2C2C, muted sage #8A9E85
- Fonts: Playfair Display (headings), Inter (body)
- References: Artifact Uprising, Jose Villa Photography, Junebug Weddings

### C — Layout & Motion
- Layout style: Editorial columns — 1-col / 2-col / full-bleed alternating rhythm
- Motion intensity: Moderate — staggered reveals, scroll-triggered transforms
- Special interactions: Parallax, booking/availability calendar

### D — Tech Stack
- Framework: Angular (standalone components, Signals, modern control flow)
- Styling: Tailwind CSS
- Constraints: WCAG AA accessibility

---

## Tailored Skill Prompt

### 1. Design Identity

Captured Photography lives in the **Nature Distilled** archetype — warm cream backgrounds,
organic spacing, and editorial restraint that lets the photography do the talking.
The aesthetic blends the calm luxury of a high-end print magazine with generous negative
space, so every image feels like it was placed with intention. Nothing competes with the photos.

### 2. Typography Rules

- Display font: `Playfair Display` — serif elegance that signals trust and timelessness
- Body font: `DM Sans` — humanist sans that pairs warmly without feeling corporate
- Loading: Google Fonts (`Playfair Display:ital,wght@0,400;0,700;1,400` + `DM+Sans:wght@400;500`)

Fluid type scale:
```css
--text-xs:   clamp(0.75rem,  0.7rem  + 0.25vw, 0.875rem);
--text-sm:   clamp(0.875rem, 0.8rem  + 0.375vw, 1rem);
--text-base: clamp(1rem,     0.9rem  + 0.5vw,   1.125rem);
--text-lg:   clamp(1.125rem, 1rem    + 0.75vw,  1.375rem);
--text-xl:   clamp(1.5rem,   1.2rem  + 1.5vw,   2.25rem);
--text-2xl:  clamp(2rem,     1.5rem  + 2.5vw,   3.5rem);
--text-hero: clamp(3rem,     2rem    + 5vw,      8rem);
```

### 3. Colour System

Strategy: warm analogous palette — cream base, taupe mid-tones, charcoal text, sage accent.

```css
--color-bg:      #FAF7F2;  /* warm cream — page background */
--color-surface: #F2EDE4;  /* slightly deeper cream — cards, sections */
--color-border:  #E0D5C5;  /* soft taupe border */
--color-text:    #2C2C2C;  /* deep charcoal — primary text */
--color-muted:   #7A7060;  /* warm grey — secondary text, captions */
--color-accent:  #8A9E85;  /* muted sage — CTAs, highlights */
--color-taupe:   #C9B99A;  /* soft taupe — decorative, dividers */
```

### 4. Spatial & Layout Rules

- Layout pattern: Editorial columns — full-bleed hero, alternating 1-col/2-col sections
- Base spacing: 4px base, t-shirt tokens (`--space-1` through `--space-24`)
- Max content width: `1280px`, centered with `--gutter: clamp(1rem, 5vw, 3rem)`
- Images always bleed to container edges — no rounded corners on hero/gallery images
- Section padding: minimum `--space-16` top and bottom

### 5. Animation Philosophy

- Entrance: staggered fade-up on scroll (`opacity 0 → 1`, `translateY(24px) → 0`)
- Easing:
  ```css
  --ease-out:    cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  ```
- Special: subtle parallax on hero image (scroll-driven, `scale(1.05)` at rest)
- Never animate: layout shifts, font loading, form validation states, colour tokens

### 6. Stack-Specific Rules (Angular + Tailwind)

- Standalone components only — no NgModules
- Must NOT set `standalone: true` inside decorators (default in Angular v20+)
- Signals (`signal()`, `computed()`, `effect()`) for all reactive state
- Native control flow (`@if`, `@for`, `@defer`) — never `*ngIf` / `*ngFor`
- `inject()` over constructor DI
- `OnPush` change detection on every component
- `NgOptimizedImage` for all static images
- `@defer (on viewport)` for below-fold gallery sections
- `ScrollRevealDirective` via `IntersectionObserver` for entrance animations
- Extend `tailwind.config.ts` with all design tokens (colours, fonts, spacing)
- `@apply` only for complex repeated patterns — not as a crutch
- Dark mode: `darkMode: 'class'` toggled via Signal on `<html>` (future-ready, not required now)
- Use `input()` and `output()` functions — not `@Input()` / `@Output()` decorators
- Host bindings go inside the `host` object of `@Component` — not `@HostBinding`

### 7. Pages to Build

| Route | Component | Notes |
|---|---|---|
| `/` | HomeComponent | Hero, featured work, services overview, CTA |
| `/portfolio` | PortfolioComponent | Filterable gallery by category |
| `/services` | ServicesComponent | Session types, pricing cards, quote CTA |
| `/booking` | BookingComponent | Booking form with date/session picker |
| `/about` | AboutComponent | Studio story, photographer profiles |
| `/contact` | ContactComponent | Quotation request form |

### 8. The 10x Check

Before finalising any component ask: **"Would this stop someone scrolling on Dribbble?"**
If not, push harder on: font sizing, colour commitment, layout asymmetry,
or a single entrance animation that earns a double-take.
 