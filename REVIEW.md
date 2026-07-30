## Blocker
- use try catch when fetching data L12 to knows the error
- 

## Should Fix
- add on catch for fetchProducts in useEffect L12 for handling errors
- add debounce for SearchBar to avoid too many requests
- add .env.local to gitignore


## Nice to Have
- dont use any in L9 products/page.tsx, use import type Product
- Avoid use inline arrow function like L4 ProductCard.tsx, L8 SearchBar.tsx and use react hooks to memoize event handlers
- add error handling like toast or alert on catch fetchProducts in products/page.tsx
- Avoid use dangerouslySetInnerHTML in PorudctCard.tsx to show HTML content
