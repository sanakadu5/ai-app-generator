# AI App Generator

A Next.js app that renders UI from JSON configuration in real time. It includes a JSON editor, live preview, and dynamic renderers for forms, tables, and dashboards.

## Features

- JSON-driven UI rendering
- Dynamic form generation with `react-hook-form`
- Searchable and paginated employee table
- Dashboard cards with icon mapping and dynamic stats
- Smooth preview animations via `framer-motion`
- Light / dark theme toggle with `next-themes`
- Runtime validation and graceful error handling for invalid JSON

## Getting Started

### Prerequisites

- Node.js 18+ or compatible
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open http://127.0.0.1:3000 in your browser.

## Available Scripts

- `npm run dev` - Start the Next.js development server
- `npm run build` - Build the production app
- `npm run start` - Run the production server after build
- `npm run lint` - Run ESLint

## JSON Configuration

The app reads JSON from the editor and renders UI based on the `component` field.

### Supported component types

- `form`
- `table`
- `dashboard`

### Example: form

```json
{
  "component": "form",
  "title": "Registration",
  "subtitle": "Create your account using the fields below.",
  "fields": [
    { "type": "text", "label": "Name", "name": "name", "placeholder": "Your full name" },
    { "type": "email", "label": "Email", "name": "email", "placeholder": "hello@example.com" },
    { "type": "password", "label": "Password", "name": "password", "placeholder": "Create a secure password" },
    { "type": "select", "label": "Role", "name": "role", "options": ["Designer", "Developer", "Product"] },
    { "type": "checkbox", "label": "Subscribe to newsletter", "name": "subscribe" }
  ]
}
```

### Example: table

```json
{
  "component": "table",
  "title": "Employee Directory",
  "columns": ["Name", "Title", "Department", "Location"],
  "rows": [
    ["Ava Martin", "Product Designer", "Design", "New York"],
    ["Leo Carter", "Engineering Lead", "Engineering", "Seattle"],
    ["Mia Patel", "Marketing Manager", "Marketing", "Austin"],
    ["Noah Brooks", "Customer Success", "Support", "Denver"]
  ]
}
```

### Example: dashboard

```json
{
  "component": "dashboard",
  "title": "Sales Overview",
  "cards": [
    { "label": "Users", "value": "5,212", "icon": "users", "trend": "+12%" },
    { "label": "Revenue", "value": "$128.4k", "icon": "dollar", "trend": "+8%" },
    { "label": "Orders", "value": "842", "icon": "package", "trend": "+4%" },
    { "label": "Growth", "value": "14.2%", "icon": "bar", "trend": "+26%" }
  ],
  "stats": [
    { "title": "Conversion Rate", "value": "6.4%" },
    { "title": "Active Sessions", "value": "1238" }
  ],
  "status": "Stable"
}
```

## Project Structure

- `src/app/page.tsx` - Main UI, JSON editor, and preview container
- `src/app/layout.tsx` - Root layout with theme provider
- `src/components/DynamicRenderer.tsx` - Dispatch component renderer
- `src/components/FormRenderer.tsx` - Dynamic form renderer
- `src/components/TableRenderer.tsx` - Searchable table renderer
- `src/components/DashboardRenderer.tsx` - Dynamic dashboard renderer
- `src/lib/validator.ts` - JSON schema validation
- `src/lib/templates.ts` - Sample JSON templates
- `src/lib/iconMap.ts` - Icon mapping for dashboard cards
- `src/store/useAppStore.ts` - Zustand state store for config JSON

## Notes

- The app currently serves on `http://127.0.0.1:3000` by default.
- If the dev server encounters a stale build artifact issue, delete the `.next` folder and restart.

## License

This project is provided as-is.
