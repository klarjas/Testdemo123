# Phsar POS Settings — Design & Architecture Specification

## 1. Layout Structure

- **Top Utility Bar (`.topbar`)**: Sticky `100%` width header (`z-index: 20`) containing the Phsar POS Settings title, a **Desktop / Mobile** viewport simulator toggle, and a **Reset Demo** action.
- **Desktop Split Workspace (`.workspace__grid`, `>= 1025px`)**:
  - **Left Column (`minmax(0, 1fr)`)**: Stacked configuration cards:
    1. `ShopIdentityCard`
    2. `DisplayStyleSelector`
    3. `CategoryManager`
  - **Right Column (`430px`, `position: sticky; top: 78px`)**: `PosLivePreview` rendering a live interactive POS register header, category selector, subcategory filter pills, and sample items.
- **Tablet & Mobile Workspace (`<= 1024px` or `.is-mobile-sim`)**:
  - Collapses to a single column.
  - Exposes a segmented tab bar (`.mobile-view-tabs`: **Settings** | **Live POS Preview**) so users can switch cleanly between editing and previewing without losing scroll context.

## 2. Component Hierarchy

```text
AppShell (index.html + main.js)
├── TopBar (viewport switcher + reset action)
├── Workspace (#workspace)
│   ├── MobileViewTabs (Settings / Live POS Preview)
│   ├── SettingsColumn (#settings-column)
│   │   ├── ShopIdentityCard (pencil trigger -> ShopEditDrawer)
│   │   ├── DisplayStyleSelector (Dropdown | Image Custom | List)
│   │   └── CategoryManager (Add, drag/arrow reorder, pencil -> CategoryEditDrawer, delete)
│   └── PreviewColumn (#preview-column)
│       └── PosLivePreview (real-time shop header, active style, subcategories, sample items)
├── Drawer (#drawer + #drawer-backdrop)
│   ├── ShopEditDrawer (name, subtitle, logo presets + file upload)
│   └── CategoryEditDrawer (name, image presets + file upload, subcategory CRUD + reorder)
└── ToastManager (#toast-container)
```

## 3. Reusable Components & Responsibilities

| Component | File | Responsibility |
| --- | --- | --- |
| `Drawer` | `src/components/Drawer.js` | Reusable modal slide-over (desktop) / bottom-sheet (mobile) container with backdrop click, `Escape` key dismissal, and focus restoration. |
| `ShopIdentityCard` | `src/components/ShopIdentityCard.js` | Displays shop logo, name, branch subtitle, and status pills with an object-based pencil trigger. |
| `ShopEditDrawer` | `src/components/ShopEditDrawer.js` | Populates `Drawer` with shop name/subtitle validation, 4 SVG logo presets, and local image upload via `FileReader`. |
| `DisplayStyleSelector` | `src/components/DisplayStyleSelector.js` | Accessible `radiogroup` for switching between `dropdown`, `image-custom`, and `list` with mini wireframe previews. |
| `CategoryManager` | `src/components/CategoryManager.js` | Renders ordered category rows with HTML5 drag-and-drop, keyboard-friendly `↑`/`↓` reorder buttons, subcategory chips, pencil edit, and delete. |
| `CategoryEditDrawer` | `src/components/CategoryEditDrawer.js` | Unified create/edit drawer for category name, 8-item image gallery + custom upload, and full subcategory CRUD + inline pencil rename + reorder. |
| `PosLivePreview` | `src/components/PosLivePreview.js` | Live POS register simulator reflecting shop identity, active category display style, subcategory filtering, and sample product tiles. |
| `ToastManager` | `src/components/Toast.js` | Ephemeral status notifications with optional **Undo** callback (used for category deletion). |
| `SettingsStore` | `src/state/store.js` | Centralized state management, `localStorage` persistence, and snapshot/restore for Undo. |

## 4. Drawer Behavior

- **Desktop (`> 768px`)**: Slides in from the right (`width: min(440px, 100vw)`), fixed full height, scrollable `.drawer__body`, sticky `.drawer__footer` with Cancel and Primary Save actions.
- **Mobile (`<= 768px` or `.is-mobile-sheet`)**: Converts to a rounded bottom sheet (`max-height: 88vh`, `border-radius: 18px 18px 0 0`) sliding up from the bottom edge.
- **Accessibility**: `role="dialog"`, `aria-modal="true"`, `aria-labelledby="drawer-title"`, closes on `Escape` or backdrop click, and returns focus to the triggering element on close.

## 5. Editing Interactions (Object-Based)

- **Pencil Icon Pattern**: Every editable entity (Shop Identity, each Category row, and each Subcategory row inside the Category drawer) uses a consistent pencil icon trigger (`icons.pencil`).
- **Non-Destructive Delete**: Deleting a category snapshots the store state and displays a 4-second **Undo** toast.
- **Dual Reordering**: Categories support both pointer drag-and-drop (`⋮⋮`) and explicit Up/Down buttons (`↑`/`↓`) for touch and keyboard accessibility.

## 6. Responsive Behavior

- Breakpoint `1024px`: Two-column desktop grid switches to single-column with the **Settings / Live POS Preview** tab switcher.
- Breakpoint `768px`: Desktop right-side drawer switches to bottom-sheet drawer; topbar hides the desktop-only viewport simulator switch; category row actions wrap cleanly below row metadata.
- Breakpoint `640px`: Display style selector grid stacks from 3 columns to 1 column.

## 7. Theme & Color Specifications

Defined in `src/styles/tokens.css` (zero `!important` rules):

- **Primary Brand**: `#0F766E` (`--color-primary`), Hover `#0D9488` (`--color-primary-hover`), Soft Tint `#F0FDFA` (`--color-primary-soft`), Border `#99F6E4` (`--color-primary-border`)
- **Accent**: `#D97706` (`--color-accent`), Soft `#FFFBEB`
- **Canvas & Surfaces**: App Background `#F1F5F9` (`--color-bg`), Card Surface `#FFFFFF` (`--color-surface`), Muted Surface `#F8FAFC` (`--color-surface-muted`)
- **Borders**: `#E2E8F0` (`--color-border`), Strong `#CBD5E1` (`--color-border-strong`)
- **Typography**: Primary `#0F172A`, Secondary `#475569`, Muted `#64748B`
- **Semantic Danger / Success**: Danger `#DC2626` (`#FEF2F2` tint), Success `#059669` (`#ECFDF5` tint)
