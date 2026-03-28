# AI Development Rules

## General Rules
- Always write clean, modular, and readable code
- Follow latest official documentation
- Avoid outdated patterns
- Use TypeScript strictly (no `any` unless necessary)

## Architecture Rules
- Use component-based structure
- Separate UI, logic, and data layers
- Keep functions small and reusable

## UI/UX Rules
- Mobile-first design
- Use Google Stitch MCP for UI generation
- Prioritize speed and usability
- Large buttons for touch interaction

## Code Rules
- Use async/await properly
- Handle errors properly
- Use environment variables for configs

## Database Rules
- Use Prisma schema properly
- Normalize data
- Avoid redundant fields

## Naming Conventions
- camelCase for variables
- PascalCase for components
- snake_case for database fields (optional consistency)

## Performance Rules
- Avoid unnecessary re-renders
- Optimize queries
- Lazy load when needed

## Security Rules
- Validate all inputs
- Sanitize user data
- Protect API routes

## Version Control Rules
- Every feature = separate branch
- Use meaningful commit messages
- Follow commit convention:

feat: add cart system  
fix: resolve checkout bug  
refactor: improve API structure  