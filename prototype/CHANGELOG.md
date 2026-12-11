# Changelog — Phsar POS Settings Redesign

## [1.0.0] — Initial Prototype & Developer Handoff

### Design Decisions
- **Object-Based Editing via Drawers**: Replaced inline form clutter with focused pencil-icon triggers that open context-specific slide-over drawers (`ShopEditDrawer`, `CategoryEditDrawer`), keeping the main Settings page scannable.
- **Immediate Live POS Preview**: Added a sticky right-hand POS register preview on desktop (and a dedicated tab on mobile) so merchants can verify Shop Logo, Shop Name, Category Display Style (`Dropdown`, `Image Custom`, `List`), and Subcategories in real time before leaving Settings.
- **Accessible Dual Reordering**: Paired HTML5 drag-and-drop handles with explicit Up/Down arrow buttons so reordering works reliably across mouse, touch, and keyboard navigation.
- **Bottom-Sheet Adaptation on Mobile**: Drawers automatically transform into bottom sheets on mobile viewports (`<= 768px` and simulated mobile mode) for thumb-friendly reachability.
- **Zero-Dependency Architecture**: Implemented with native ES6 modules and CSS Custom Properties (strictly avoiding CSS `!important` and external build tooling) so the prototype runs standalone and maps cleanly to React/Vue/Next.js components during production integration.

### Implemented Features
- Shop Name, Branch Subtitle, and Shop Logo editing (4 SVG presets + custom file upload).
- Category Display Style switcher (`Dropdown`, `Image Custom`, `List`) with mini visual wireframes.
- Full Category CRUD (Create, Read, Edit, Delete with Undo toast, Drag-and-Drop + Arrow reorder).
- Category Image picker (8 custom SVG category illustrations + custom file upload).
- Subcategory CRUD + inline pencil rename + reorder inside `CategoryEditDrawer`.
- Desktop & Mobile viewport simulator in the top bar alongside real responsive CSS breakpoints.
