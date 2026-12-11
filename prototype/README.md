# Phsar POS — Settings Redesign Prototype

An interactive, zero-dependency, self-contained UI/UX prototype for the **Phsar POS Settings** redesign. Built with semantic HTML5, modular CSS (using CSS Custom Properties with zero `!important`), and vanilla ES6+ modules for straightforward inspection and integration into the production Phsar POS codebase.

## Quick Start

Because the prototype uses native ES Modules (`<script type="module">`), serve the directory over a local HTTP server:

```bash
# Option 1: Python 3 (built-in on macOS/Linux)
python3 -m http.server 8080

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:8080` in any modern browser.

## What You Can Test

1. **Shop Identity Editing**: Click the **Edit** (pencil icon) button on the Shop Identity card to open the slide-over drawer, rename the shop, update the branch subtitle, pick a preset SVG logo, or upload a custom logo image.
2. **Category Display Styles**: Switch between **Dropdown**, **Image Custom**, and **List** and watch the **Live POS Preview** update immediately.
3. **Category Management**: Click **+ Add Category**, drag-and-drop rows (`⋮⋮`) or use the `↑` / `↓` buttons to reorder categories, click the **Edit** pencil icon to rename or change the category image, or delete with an **Undo** toast.
4. **Subcategory Management**: Inside any category's edit drawer, add new subcategories, click the pencil icon to rename subcategories inline, reorder them, or delete them.
5. **Desktop & Mobile Layouts**: Use the **Desktop / Mobile** toggle in the top bar (or resize your browser window below `1024px` / `768px`) to test the responsive layout, mobile Settings/Preview tabs, and bottom-sheet drawers.
6. **Local Persistence**: Changes persist automatically in `localStorage`. Click **Reset Demo** in the top bar at any time to restore the initial sample data.

## Project Structure

```text
phsar-pos-settings-prototype/
├── index.html
├── README.md
├── DESIGN_SPEC.md
├── CHANGELOG.md
├── assets/
│   ├── logo/                 # 4 preset SVG shop logos
│   └── categories/           # 8 preset SVG category illustrations
└── src/
    ├── main.js               # App bootstrap & event wiring
    ├── data/
    │   └── seed.js           # Realistic Phsar POS sample data & presets
    ├── state/
    │   └── store.js          # Reactive state store + localStorage + undo snapshots
    ├── styles/
    │   ├── tokens.css        # Design tokens (colors, spacing, radii, shadows)
    │   ├── base.css          # Reset & accessibility utilities (no !important)
    │   ├── layout.css        # App shell, split workspace, mobile simulator
    │   └── components.css    # Cards, pencil triggers, drawers, POS preview, toast
    └── components/
        ├── icons.js
        ├── Drawer.js
        ├── ShopIdentityCard.js
        ├── ShopEditDrawer.js
        ├── DisplayStyleSelector.js
        ├── CategoryManager.js
        ├── CategoryEditDrawer.js
        ├── PosLivePreview.js
        └── Toast.js
```
