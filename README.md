# PIS Employee Hierarchy - Angular Edition

This is the Angular rewrite of the PIS Employee Hierarchy System. It preserves the exact same design and functionality as the original React application.

## Features

- **Login** - Admin (admin/admin), Viewer (user/user), or Guest access
- **Dashboard** - Personnel metrics, department distribution chart, operating authorities
- **Employee Directory** - Searchable/filterable personnel table
- **Org Chart** - Interactive hierarchy visualization
- **Departments View** - Department breakdown with member counts

## Running the Application

```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm start
```

The app will be available at `http://localhost:4200`

## Build

```bash
npm run build
```

## Project Structure

- `src/app/models/` - TypeScript interfaces and enums
- `src/app/components/` - Angular components (Login, Sidebar, Dashboard, etc.)
- `src/app/shared/` - Shared icon components
- `src/app/constants.ts` - Initial employee data
- `src/app/services/` - Services (Gemini - deactivated)

## Tech Stack

- Angular 21
- TypeScript
- Tailwind CSS
- Standalone components
