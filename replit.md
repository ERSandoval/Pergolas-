# Replit.md

## Overview

This is a **Restaurant Order Management System** ("Buscador de Órdenes" / Order Finder) built as a client-side web application. It allows restaurant staff to search through a menu, select items, configure specifications (like meat doneness and side dishes for grill items), and manage orders. The application is built entirely with vanilla HTML, CSS, and JavaScript — no frameworks or build tools.

The menu includes categories like Entradas (Appetizers), Pastas, Sopas (Soups), Platos Fuertes (Main Courses), Tacos, Wraps, Hamburguesas (Burgers), and likely more categories in the full file. Some menu items support **variants** (e.g., Nachos can be "Media" or "Completo" at different prices) and **specifications** (e.g., meat doneness selection, side dish selection for grill items).

The UI is in **Spanish**, targeting a Latin American restaurant context.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Pure vanilla stack**: HTML (`index.html`), CSS (`style.css`), and JavaScript (`script.js`) with no frameworks, bundlers, or transpilers.
- **Single-page application pattern**: Everything runs in one HTML page with modal-based interactions for item specifications.
- **Menu data is hardcoded** in `script.js` as a JavaScript array of objects. Each menu item has `name`, `price`, `category`, and optionally `variants` (array of `{name, price}` objects).
- **Search functionality**: An input field (`#menuSearch`) with a results container (`#searchResults`) for filtering menu items.
- **Modal system**: A modal (`#specificationsModal`) handles item customization — meat doneness (`select` dropdown) and side dish selection (checkbox grid limited to 2 selections).
- **CSS uses custom properties** (CSS variables) for theming with a red primary color (`#d32f2f`), making it easy to restyle.

### Design Decisions
- **No backend**: This is a fully client-side application. All data (menu items, orders) lives in the browser. There is no server, database, or API.
- **No build step**: Files are served directly — no bundling, minification, or preprocessing needed.
- **Hardcoded menu**: The menu is defined as a JS constant rather than fetched from an API. This keeps things simple but means menu changes require code edits.
- **Variant system**: Items with multiple options (like Queso Fundido with Puyazo/Camarón/Chorizo sub-types) use a `variants` array, each with its own price.
- **Specification modal for grill items**: Grill items get special treatment with meat doneness options and a side dish picker (select exactly 2 from 8 options).

### File Structure
```
├── index.html    # Main HTML page with modal markup
├── style.css     # All styles, CSS custom properties for theming
├── script.js     # Menu data, search logic, order management, modal handling
```

### Key Patterns
- DOM manipulation via `document.getElementById` and similar vanilla JS APIs
- Event-driven UI (search input events, checkbox constraints, modal open/close)
- Category-based menu organization for filtering and display

## External Dependencies

**None.** This project has zero external dependencies — no npm packages, no CDN libraries, no backend services, no databases, and no third-party APIs. Everything is self-contained in three static files.

If expanding this project, potential additions might include:
- A backend server (Node.js/Express) for order persistence
- A database (PostgreSQL with Drizzle, or SQLite) for storing orders and menu items
- Print/receipt generation for kitchen tickets
- Real-time updates via WebSockets for kitchen display systems