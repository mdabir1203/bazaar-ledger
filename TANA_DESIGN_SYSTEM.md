# তানা (Tana) — Bangladesh Cultural Design System

> A retailer design language woven from Jamdani muslin, Nakshi Kantha embroidery, Bengal terracotta, Padma river waters, and Dhaka's rickshaw folk art. Warm, handcrafted, and unmistakably Bangladeshi.

---

## 🧭 Quick Reference

```css
/* Core Tokens */
--page-background: #FAF7F2;    /* Muslin warm white */
--heading-color:   #1A1040;    /* Ink deep (never pure black) */
--body-color:      #2D2158;    /* Ink mid */
--primary-cta:     #1B7A8A;    /* Padma teal */
--gold-accent:     #C8902A;    /* Jamdani gold */
--sale-accent:     #C13524;    /* Shurkhi vermillion (sale only) */
--success:         #006A4E;    /* Bangladesh flag green */
--border-default:  #DDD0BA;    /* Warm jute-tone border */

/* Shadow Formula */
--shadow-product: rgba(139,90,43,0.18) 0px 8px 24px -8px,
                  rgba(26,16,64,0.10) 0px 4px 12px -4px;

/* Typography */
--font-display: 'Noto Serif Bengali', 'Lora', serif;  /* Headlines */
--font-ui:      'Hind Siliguri', 'Noto Sans Bengali', system-ui;  /* UI text */
```

---

## 1. 🧵 Foundation — Cultural Mapping

Every visual decision traces back to a Bangladeshi cultural artifact.

| Cultural Source | Visual Application | Key Tokens |
|----------------|-------------------|-----------|
| **জামদানি Jamdani Muslin** | Background textures, gold accents, geometric motifs | `--muslin: #FAF7F2`, `--gold: #C8902A`, lattice patterns |
| **নকশি কাঁথা Nakshi Kantha** | Dot-grid patterns, warm cream surfaces, storytelling hierarchy | `--muslin-warm: #F2E8D5`, radial dot backgrounds |
| **রিকশা শিল্প Rickshaw Art** | Urgency badges, bold CTAs, promotional sections | `--shurkhi: #C13524`, orthogonal grid patterns |
| **পোড়ামাটি Terracotta** | Warm shadow tinting, earth-toned borders | `--shadow-jute: rgba(139,90,43,0.18)`, `--terracotta: #B8440E` |
| **পদ্মা নদী Padma River** | Primary interactive color, trust signals | `--padma: #1B7A8A`, focus rings, active states |
| **বাংলা লিপি Bangla Script** | Brand identity, section headers, cultural authenticity | `Noto Serif Bengali` for display, `Hind Siliguri` for UI |

> **System Name Meaning**: *Tana* (তানা) = the warp thread in weaving. The foundational threads stretched on a loom before the pattern begins. This design system is the warp; every product built on it is the weave.

---

## 2. 🎨 Color Palette

### Primary & Background

| Name | Hex | Role |
|------|-----|------|
| Muslin White | `#FAF7F2` | Page background — warm, fabric-like, never cold |
| Muslin Warm | `#F2E8D5` | Card surfaces, aged fabric sections |
| Muslin Deep | `#E8D9BF` | Pressed fabric, deeper surfaces |
| Ink Deep | `#1A1040` | Primary headings, dark sections, brand anchor |
| Ink Mid | `#2D2158` | Body text, labels, secondary headings |
| Ink Soft | `#5C5180` | Captions, placeholder, metadata |

### Interactive — Padma River

| Name | Hex | Role |
|------|-----|------|
| Padma | `#1B7A8A` | Primary CTA, links, active states |
| Padma Hover | `#156A79` | Hover state for primary elements |
| Padma Deep | `#0E4F5C` | Pressed/active, icon hover |
| Padma Light | `#C5E8EE` | Hover backgrounds, selected borders |
| Padma Soft | `#E8F5F7` | Softest tint, subdued backgrounds |

### Accent — Jamdani Gold

| Name | Hex | Role |
|------|-----|------|
| Jamdani Gold | `#C8902A` | Brand accent, premium labels, category eyebrows |
| Gold Hover | `#A87520` | Hover on gold-accented elements |
| Gold Light | `#F5DFA0` | Premium badge backgrounds, borders |
| Gold Soft | `#FBF3DC` | Softest gold tint, featured card backs |

### Accent — Shurkhi Vermillion (Rickshaw Art) ⚠️ Sale/Urgency Only

| Name | Hex | Role |
|------|-----|------|
| Shurkhi Red | `#C13524` | Sale/urgency badges, error states, festival accents |
| Shurkhi Hover | `#A32B1C` | Hover on shurkhi elements |
| Shurkhi Light | `#F5C1BA` | Sale badge backgrounds, light washes |
| Shurkhi Soft | `#FBE9E7` | Error/warning backgrounds, softest tint |

### Supporting Colors

| Name | Hex | Role |
|------|-----|------|
| Bengal Green | `#006A4E` | Success, availability — Bangladesh flag |
| Terracotta | `#B8440E` | Warm accent, handcraft category labels |
| Jute Brown | `#8B6533` | Shadow tinting, dashed decorative borders |
| Kantha Indigo | `#6B3FA0` | Decorative-only — brand section gradients |
| Border Default | `#DDD0BA` | Standard borders — warm, never cold gray |

---

## 3. 🔤 Typography System

### Font Stack

```css
/* Display Font — Cultural Authority */
--font-display: 'Noto Serif Bengali', 'Lora', Georgia, serif;
/* Use: 24px+ for headlines, weight 400 as signature */

/* UI Font — Screen Legibility */
--font-ui: 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif;
/* Use: Body text, labels, buttons — weights 400/500/600 only */
```

### Type Scale

| Token | Font | Size | Weight | Line-height | Letter-spacing | Use |
|-------|------|------|--------|-------------|----------------|-----|
| `ds-title-hero` | Noto Serif Bengali | 56px | 400 | 1.08 | -1.2px | Hero headlines |
| `ds-title-xl` | Noto Serif Bengali | 42px | 400 | 1.12 | -0.8px | Major section titles |
| `ds-title-lg` | Noto Serif Bengali | 32px | 400 | 1.18 | -0.5px | Section headings |
| `ds-title-md` | Noto Serif Bengali | 24px | 400 | 1.25 | -0.3px | Sub-headings |
| `ds-heading` | Hind Siliguri | 18px | 600 | 1.35 | normal | Card titles |
| `ds-body-lg` | Hind Siliguri | 18px | 300 | 1.65 | normal | Introductory text |
| `ds-body` | Hind Siliguri | 16px | 400 | 1.60 | normal | Body copy |
| `ds-body-sm` | Hind Siliguri | 14px | 400 | 1.55 | normal | Secondary text |
| `ds-caption` | Hind Siliguri | 12px | 400 | 1.4 | normal | Metadata, hints |
| `ds-eyebrow` | Hind Siliguri | 11px | 600 | 1.0 | 0.18em + uppercase | Category labels |

### Typography Principles

✅ **Bilingual by Default**: Every brand moment pairs Bengali script with Latin. Bangla first, Latin accompanies.

✅ **Weight 400 as Display Signature**: Noto Serif Bengali at 400 carries visual authority via the *matra* (headline stroke). Never bold (700) for display.

✅ **Taka Symbol & Bengali Numerals**: Prices display as `৳ ৩,৪৫০` (primary) with Latin numerals as secondary. Use `font-variant-numeric: tabular-nums` for financial data.

✅ **Progressive Tracking**: Letter-spacing tightens with scale: `-1.2px` at 56px → `-0.8px` at 42px → `-0.5px` at 32px → `-0.3px` at 24px → `normal` below 20px. Category eyebrows use `+0.14–0.22em`.

---

## 4. 🧱 Components

### Buttons

```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 20px;
  border-radius: var(--radius-sm); /* 4px */
  font-family: var(--font-ui);
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.18s ease;
}
```

| Variant | Background | Text | Hover | Use |
|---------|-----------|------|-------|-----|
| Primary (Padma) | `#1B7A8A` | `#fff` | `#156A79` | Add to cart, Checkout, primary CTA |
| Gold (Jamdani) | `#C8902A` | `#fff` | `#A87520` | Buy now, premium/featured actions |
| Shurkhi | `#C13524` | `#fff` | `#A32B1C` | Sale actions, urgency CTAs **only** |
| Ghost | `transparent` | `#1B7A8A` | bg: `#E8F5F7` | Secondary actions, wishlists |
| Outline Ink | `transparent` | `#1A1040` | bg: `#F2E8D5` | Neutral tertiary actions |

**Sizes**: `.btn-sm` (6px 14px, 13px), `.btn` (default), `.btn-lg` (13px 28px, 16px)

### Badges

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
}
```

| Badge | Background | Text | Border | Use |
|-------|-----------|------|--------|-----|
| Success | `rgba(0,106,78,0.12)` | `#006A4E` | `rgba(0,106,78,0.25)` | In stock, confirmed |
| Gold | `#FBF3DC` | `#A87520` | `#F5DFA0` | Premium, featured, curated |
| Shurkhi | `#FBE9E7` | `#A32B1C` | `#F5C1BA` | Sale price, discount, urgency |
| Padma | `#E8F5F7` | `#0E4F5C` | `#C5E8EE` | New arrival, fresh stock |
| Neutral | `#F2E8D5` | `#5C5180` | `#DDD0BA` | Handmade, general info |
| Ink | `#1A1040` | `#FAF7F2` | `#1A1040` | Limited edition, exclusives |

### Cards

```css
.card {
  background: #fff;
  border: 1px solid var(--border-default); /* #DDD0BA */
  border-radius: var(--radius-lg); /* 8px */
  padding: var(--sp-6); /* 24px */
  box-shadow: 
    var(--shadow-jute) 0px 8px 24px -8px,
    var(--shadow-ink) 0px 4px 12px -4px;
}
```

| Card Type | Background | Use |
|-----------|-----------|-----|
| `.card` | `#fff` | Standard product info, descriptions |
| `.card-muslin` | `#F2E8D5` | Feature highlights, category sections |
| `.card-ink` | `#1A1040` | Featured brand moments, editorial (white text) |
| `.card-padma` | `#1B7A8A` | Primary action panels (white text) |
| `.card-elevated` | `#fff` + L3 shadow | Featured cards, dropdowns, modals |

### Product Card Structure

```html
<div class="product-card">
  <div class="product-img product-img-jamdani">🧣</div>
  <div class="product-body">
    <div class="product-category">জামদানি · Jamdani</div>
    <div class="product-name">শাদা জামদানি শাল</div>
    <div class="product-desc">Hand-woven white jamdani shawl...</div>
    <div class="product-footer">
      <div class="product-price">৳ ৪,৮০০ <span>/ piece</span></div>
      <button class="btn btn-primary btn-sm">যোগ করুন</button>
    </div>
  </div>
</div>
```

### Input Fields

```css
.input-field {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md); /* 6px */
  font-family: var(--font-ui);
  font-size: 15px;
  color: var(--ink);
  background: #fff;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input-field:focus {
  border-color: var(--padma);
  box-shadow: 0 0 0 3px rgba(27,122,138,0.12);
}
```

**Labels**: Use bilingual format — `আপনার নাম / Your Name` with `Noto Serif Bengali 14px` for Bangla, `Hind Siliguri 13px wt 500` for Latin.

### Navigation

```css
.nav-demo {
  background: rgba(250,247,242,0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-default);
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--sp-6);
}
```

**Brand Mark**: 36×36px square, `--ink` background, gold Bengali initial (e.g., `ত`), `Noto Serif Bengali 18px`.

**Links**: `Hind Siliguri 14px wt 500`, `--ink-mid` color, hover: `--muslin-warm` bg + `--ink` text, active: `--padma-soft` bg + `--padma` text.

---

## 5. 🌀 Patterns & Motifs

### CSS Pattern Utilities

```css
/* Jamdani Lattice — Hero/Featured ONLY */
.jamdani-bg {
  background-image:
    repeating-linear-gradient(45deg, transparent, transparent 14px, rgba(200,144,42,0.09) 14px, rgba(200,144,42,0.09) 15px),
    repeating-linear-gradient(-45deg, transparent, transparent 14px, rgba(200,144,42,0.09) 14px, rgba(200,144,42,0.09) 15px);
}

/* Nakshi Dot Grid — Informational panels ONLY */
.nakshi-dot-bg {
  background-image: radial-gradient(circle, rgba(27,122,138,0.14) 1px, transparent 1px);
  background-size: 16px 16px;
}

/* Rickshaw Grid — Sale/Promotional ONLY */
.rickshaw-strip {
  background: var(--shurkhi);
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(193,53,36,0.07) 15px, rgba(193,53,36,0.07) 16px),
    repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(193,53,36,0.07) 15px, rgba(193,53,36,0.07) 16px);
}
```

### Ornamental Dividers

```css
/* Gold ornate — dark sections */
.ds-divider-ornate {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
  margin: var(--sp-8) 0;
  color: var(--gold);
}
.ds-divider-ornate::before,
.ds-divider-ornate::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--gold);
}
```

**Types**:
1. `✦ জামদানি সংগ্রহ ✦` — Gold ornate for section headings in dark sections
2. `─ ❋ ─` — Gold dashed with motif for collection separators
3. `─ নতুন সংযোজন ─` — Padma double-line with label for "New Arrivals"

---

## 6. 🌫️ Depth & Shadow System

Tana uses **warm jute-brown shadows** (`rgba(139,90,43,…)`) instead of blue-tech shadows. Multi-layer approach pairs far jute shadow with close ink shadow for parallax depth.

| Level | Shadow Declaration | Use |
|-------|-------------------|-----|
| **L0 Flat** | `none` | Page background, inline text |
| **L1 Ambient** | `rgba(60,40,10,0.05) 0px 2px 6px` | Hover hints, subtle lift |
| **L2 Standard** | `rgba(139,90,43,0.12) 0px 6px 20px -4px, rgba(26,16,64,0.07) 0px 2px 6px -2px` | Product cards, panels |
| **L3 Elevated** | `rgba(139,90,43,0.18) 0px 30px 50px -20px, rgba(26,16,64,0.10) 0px 8px 20px -8px` | Featured cards, dropdowns |
| **L4 Deep** | `rgba(80,45,10,0.22) 0px 14px 24px -10px, rgba(26,16,64,0.12) 0px 6px 14px -6px` | Modals, drawers |
| **Focus Ring** | `0 0 0 3px rgba(27,122,138,0.35)` | Keyboard focus accessibility |

> 💡 **Shadow Philosophy**: Where Stripe uses blue-tinted tech shadows, Tana uses warm organic shadows. Elevated elements feel lifted from handwoven fabric, not floating in a data center.

---

## 7. 📐 Layout & Spacing

### Spacing Scale (8px base)

| Token | Value | Use |
|-------|-------|-----|
| `--sp-1` | 4px | Micro gaps, icon padding |
| `--sp-2` | 8px | Base unit, badge padding |
| `--sp-3` | 12px | Card internal gaps |
| `--sp-4` | 16px | Component padding |
| `--sp-5` | 20px | Larger component pad |
| `--sp-6` | 24px | Card padding, nav height |
| `--sp-8` | 32px | Sub-section spacing |
| `--sp-10` | 40px | Section internal padding |
| `--sp-12` | 48px | Major section breaks |
| `--sp-16` | 64px | Hero padding, major breaks |

### Border Radius Scale

| Token | Value | Use |
|-------|-------|-----|
| `--radius-micro` | 2px | Fine dividers, hairline elements |
| `--radius-sm` | 4px | **Buttons, badges, inputs** — workhorse |
| `--radius-md` | 6px | Input containers, nav elements |
| `--radius-lg` | 8px | Cards, panels, dropdowns |
| `--radius-xl` | 12px | Product cards, featured heroes |
| `--radius-pill` | 50px | Tag clouds, filter pills **only** |

### Grid System

| Context | Columns | Gap |
|---------|---------|-----|
| Product grid (desktop) | 4-col | 16px |
| Feature cards | 3-col | 16px |
| Split sections | 2-col | 24px |
| Hero content | 1-col centered | — |
| Max content width | 1100px centered | — |

### Responsive Breakpoints

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | <640px | 1-col, stacked nav, 40px hero title |
| Tablet | 640–1024px | 2-col products, 48px hero |
| Desktop | 1024–1280px | 3–4 col grid, full nav, 56px hero |
| Large | >1280px | Centered with generous margins |

---

## 8. ✅ Do's & Don'ts

### ✓ Do

- Use `Noto Serif Bengali` weight **400** for all display headlines — the *matra* stroke IS the brand identity
- Use warm muslin white (`#FAF7F2`) for page backgrounds — never cold `#ffffff` or gray
- Pair Bengali script with Latin in every brand touchpoint — **bilingual by default**
- Apply jute-tinted warm shadows (`rgba(139,90,43,…)`) for all elevated elements
- Use `#1A1040` (Ink Deep — warm indigo-black) for headings, never pure `#000000`
- Keep border-radius **4px–12px** — conservative rounding respects craft precision
- Use the Taka symbol (`৳`) and Bengali numerals (`০-৯`) for prices as primary display
- Alternate muslin-white and ink-dark sections for dramatic light/dark page rhythm
- Apply jamdani lattice pattern **only** to hero/featured surfaces, not content areas
- Use positive letter-spacing on category eyebrows (`0.14–0.22em`) — contrasts with tight headlines
- Use Bengal Green (`#006A4E` — flag color) **exclusively** for success/availability states
- Use shurkhi red **ONLY** for sale/urgency/error — never as a general accent

### ✗ Don't

- Don't use blue-tinted shadows (`rgba(50,50,93,…)`) — those are Stripe's. Use warm jute-brown
- Don't use Inter, Roboto, or `system-ui` as display font — `Hind Siliguri` for UI only, never headings
- Don't use pill-shaped buttons or large border-radius (16px+) on cards — rounds what should be artisan-precise
- Don't use cold gray (`#999`, `#aaa`) for body text — always use ink-toned warm grays (`#5C5180`)
- Don't use Kantha Indigo (`#6B3FA0`) for interactive elements — decorative/gradient only
- Don't use orange or yellow (`#FF6B35`, `#FFD700`) — they exist outside the cultural palette
- Don't apply patterns (jamdani lattice, nakshi dots) simultaneously on the same surface
- Don't use bold (700) with `Noto Serif Bengali` for display — weight 400 is the brand voice
- Don't use English-only labels where Bengali script would be culturally more appropriate
- Don't use neutral gray borders (`#e0e0e0`) — always use warm jute-tone borders (`#DDD0BA`)
- Don't stack multiple accent colors in one component (no shurkhi + gold together)
- Don't use the rickshaw grid pattern outside sale/promotional contexts — it carries urgency semantics

---

## 🤖 Claude Skills Integration Tips

### When generating UI code for Tana:

1. **Always start with cultural context**: "This component draws from [Jamdani/Nakshi/Rickshaw] tradition..."

2. **Use CSS custom properties**: Reference tokens like `var(--padma)`, not hardcoded hex values.

3. **Bilingual output**: Generate both Bangla and Latin text for labels, prices, CTAs.

4. **Typography hierarchy**: 

   ```css
   /* Headline */
   font-family: var(--font-display);
   font-weight: 400; /* Never 700 */
   letter-spacing: -0.8px; /* Adjust by size */
   
   /* UI Text */
   font-family: var(--font-ui);
   font-weight: 400; /* 500 for labels, 600 max for emphasis */
   ```

5. **Shadow formula**: Always use the two-layer warm shadow:

   ```css
   box-shadow: 
     rgba(139,90,43,0.18) 0px 8px 24px -8px,
     rgba(26,16,64,0.10) 0px 4px 12px -4px;
   ```

6. **Price formatting**: 

   ```html
   <span class="product-price">৳ ৩,৪৫০ <span style="font-size:13px;color:var(--ink-soft)">/ piece</span></span>
   ```

7. **Pattern usage guardrails**: 

   - Jamdani lattice → hero/featured only
   - Nakshi dots → informational panels only  
   - Rickshaw grid → sale/promotional only
   - Never combine patterns on one surface

### Prompt template for Claude:

```
Create a [component] for the Tana Bangladesh Cultural Design System.

Requirements:
- Use CSS custom properties from Tana tokens
- Typography: [display/UI] font with correct weight and tracking
- Colors: [primary/accent] from cultural palette
- Shadows: warm jute-tinted two-layer formula
- Bilingual labels: Bangla first, Latin secondary
- Cultural reference: [Jamdani/Nakshi/Rickshaw/Terracotta/Padma]

Output: HTML + CSS with inline comments explaining cultural decisions.
```
