# TaskFlow

Gestor de tareas hecho para aprender **TypeScript** y **TanStack Start**.

![Lista de tareas](docs/tasks.png)

## Qué incluye
- CRUD de tareas y categorías
- Filtros y búsqueda guardados en la URL, validados y tipados
- Dashboard con estadísticas
- Server functions de TanStack Start
- Estados de carga, error y "no encontrado"

## Qué practiqué
- TypeScript estricto: uniones, utility types, *narrowing*, genéricos
- File-based routing, loaders y search params tipados
- Validación de datos que vienen de fuera (formularios y URL)

## Cómo correrlo
\`\`\`bash
npm install
npm run dev
\`\`\`

## Limitaciones conocidas
Los datos viven en memoria del servidor y se reinician al reiniciarlo.
Próxima versión: Express + PostgreSQL y TanStack Query.

## Stack
TanStack Start · TanStack Router · TypeScript · Tailwind CSS · Vite · Nitro