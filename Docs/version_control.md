# Version Control Strategy

## Branching Strategy

main → production  
dev → integration  
feature/* → new features  

## Example
feature/pos-system  
feature/expenses  
feature/dashboard  

## Commit Format
type(scope): message

Examples:
feat(pos): add cart logic  
fix(api): correct order saving  
refactor(ui): improve layout  

## Rules
- Never commit directly to main
- Always use pull requests
- Keep commits small and focused
- Write clear commit messages

## Releases
- v0.1 → POS working
- v0.2 → Financial system
- v1.0 → Full system