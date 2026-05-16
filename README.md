# Company Blog CMS

A simple company profile and blog CRUD web application built with Next.js, TypeScript, Tailwind CSS, and LocalStorage.

## Features

- Company profile page
- About page
- Article list page with search and sorting
- Create article with validation
- View article detail
- Edit article
- Delete article with confirmation
- LocalStorage data persistence
- Form validation
- Search articles by title, content, category, or author
- Sort articles by newest, oldest, or title
- Empty state handling
- Responsive user interface
- Accessibility support (aria-labels)
- Error boundary for graceful error handling

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **LocalStorage** - Client-side data persistence

## Routing Structure

```txt
/                    Company profile page
/about               About page
/articles            Article list page (search, sort, stats)
/articles/new        Create article page
/articles/[id]       Article detail page
/articles/[id]/edit  Edit article page
```

## How to Run

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
http://localhost:3000
```

### Production Build

```bash
# Create optimized build
npm build

# Start production server
npm start
```

### Linting

```bash
# Check code quality
npm run lint
```

## Project Structure

```txt
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout with metadata
│   ├── globals.css              # Global styles
│   ├── about/
│   │   └── page.tsx             # About page
│   ├── articles/
│   │   ├── page.tsx             # Article list page
│   │   ├── new/
│   │   │   └── page.tsx         # Create article page
│   │   └── [id]/
│   │       ├── page.tsx         # Article detail page
│   │       └── edit/
│   │           └── page.tsx     # Edit article page
│   └── not-found.tsx            # 404 page
├── components/                   # Reusable components
│   ├── articles/                # Article-specific components
│   │   ├── ArticleCard.tsx      # Article preview card
│   │   ├── ArticleForm.tsx      # Form for create/edit
│   │   ├── ArticleSearchBar.tsx # Search and sort controls
│   │   ├── ArticleEmptyState.tsx # Empty state UI
│   │   └── DeleteArticleButton.tsx # Delete with confirmation
│   ├── error/                   # Error handling
│   │   └── ErrorBoundary.tsx    # Error boundary wrapper
│   ├── layout/                  # Layout components
│   │   ├── Container.tsx        # Main content container
│   │   └── Navbar.tsx           # Navigation bar
│   └── ui/                      # Reusable UI components
│       ├── Badge.tsx            # Status/category badges
│       ├── Button.tsx           # Button component
│       ├── Card.tsx             # Card wrapper component
│       ├── Input.tsx            # Input field
│       ├── LinkButton.tsx       # Styled link component
│       └── Textarea.tsx         # Textarea field
├── hooks/                        # Custom React hooks
│   └── useFormValidation.ts     # Form validation logic
├── lib/                         # Utility functions and data logic
│   ├── articles.ts              # Article CRUD operations
│   ├── constants.ts             # Application constants
│   └── utils.ts                 # Helper utilities (cn, formatDate, etc.)
└── types/                       # TypeScript type definitions
    └── article.ts               # Article types and interfaces
```

## Data Model

### Article Type

```typescript
type Article = {
  id: string;                    // Unique identifier (UUID or timestamp-based)
  title: string;                 // Article title (5-200 chars)
  content: string;               // Article content (20+ chars)
  category: string;              // Article category (defaults to "General")
  author: string;                // Author name (defaults to "Admin")
  status: "draft" | "published"; // Publication status
  createdAt: string;             // ISO date string
  updatedAt: string;             // ISO date string
};
```

## Key Features Explained

### 1. **Form Validation** (`src/hooks/useFormValidation.ts`)

Custom hook that handles form state and validation:
- Title: 5-200 characters, required
- Content: 20+ characters, required
- Category: Required
- Author: Required
- Real-time error clearing on field change

### 2. **Constants Management** (`src/lib/constants.ts`)

Centralized configuration for:
- Storage keys
- Validation rules
- UI strings and placeholders
- Sort options

### 3. **Card Component** (`src/components/ui/Card.tsx`)

Reusable wrapper for consistent card styling, reducing repetition across the app.

### 4. **LinkButton Component** (`src/components/ui/LinkButton.tsx`)

Styled navigation links with multiple variants, ensuring consistent link appearance.

### 5. **Error Boundary** (`src/components/error/ErrorBoundary.tsx`)

Catches React errors and displays graceful fallback UI instead of crashing.

### 6. **Accessibility**

- All buttons and links have `aria-label` for screen readers
- Semantic HTML structure
- Focus states for keyboard navigation
- Color contrast considerations

## Development Guidelines

### Adding a New Feature

1. **Create types** in `src/types/` if needed
2. **Add constants** to `src/lib/constants.ts`
3. **Create components** in appropriate `src/components/` subfolder
4. **Add business logic** to `src/lib/` helpers
5. **Add page/route** in `src/app/`
6. **Use existing components** and patterns (Button, Card, LinkButton, etc.)

### Code Quality Standards

- **TypeScript**: Use strict mode, proper typing
- **Components**: Keep components focused and reusable
- **Naming**: Clear, descriptive names for functions and components
- **Documentation**: Add JSDoc comments to exported functions
- **Styling**: Use Tailwind CSS classes, avoid inline styles
- **Accessibility**: Always add `aria-label` to interactive elements

### Component Patterns

#### Creating a Form Component

```typescript
import { useFormValidation } from "@/hooks/useFormValidation";

export function MyForm({ onSubmit }: { onSubmit: (values: FormValues) => void }) {
  const { values, errors, updateField, validateForm } = useFormValidation(initialValues);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

#### Creating a UI Component

```typescript
import { cn } from "@/lib/utils";

type MyComponentProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function MyComponent({ children, variant = "primary", className }: MyComponentProps) {
  return (
    <div className={cn("base-styles", variantStyles[variant], className)}>
      {children}
    </div>
  );
}
```

### Styling Guidelines

- Use Tailwind CSS utility classes
- Define variant styles in component files or `constants.ts`
- Use `cn()` utility to conditionally merge classes
- Reference colors from the design system (slate, emerald, red, amber, etc.)

### Common Tasks

#### Add a New Article Field

1. Update `Article` type in `src/types/article.ts`
2. Add validation rules to `src/lib/constants.ts`
3. Update `ArticleForm.tsx` with new field
4. Update `useFormValidation.ts` if validation changes
5. Update `ArticleCard.tsx` to display new field

#### Change Form Validation Rules

1. Edit `VALIDATION` constant in `src/lib/constants.ts`
2. Update validation logic in `src/hooks/useFormValidation.ts`
3. Test form submission with new rules

#### Add Error Handling

Wrap components with `ErrorBoundary`:

```typescript
import { ErrorBoundary } from "@/components/error/ErrorBoundary";

export default function Page() {
  return (
    <ErrorBoundary>
      <YourComponent />
    </ErrorBoundary>
  );
}
```

## Data Handling

### LocalStorage

- Articles are stored in browser's LocalStorage under key: `company-blog-cms-articles`
- Data persists across browser sessions
- Sample articles are auto-loaded on first visit if storage is empty
- All operations are synchronous (no async needed for client-side storage)

### CRUD Operations

**Create:**
```typescript
import { createArticle } from "@/lib/articles";
const newArticle = createArticle(formValues);
```

**Read:**
```typescript
import { getArticleById, getArticles } from "@/lib/articles";
const article = getArticleById(id);
const allArticles = getArticles();
```

**Update:**
```typescript
import { updateArticle } from "@/lib/articles";
const updated = updateArticle(id, formValues);
```

**Delete:**
```typescript
import { deleteArticle } from "@/lib/articles";
deleteArticle(id);
```

## Performance Considerations

- **useMemo** for filtered/sorted articles to prevent unnecessary recalculations
- **Lazy initialization** of state to prevent initial renders
- **Card component** reduces duplicate styling and DOM nodes
- **Custom hooks** enable logic reuse and code splitting

## Testing Suggestions

- Test form validation with edge cases (empty, too short, too long)
- Test LocalStorage persistence (refresh browser after creating/editing)
- Test search across all searchable fields
- Test sort options with articles from different dates
- Test delete confirmation dialog
- Test error boundary by triggering an error
- Test responsive layout on mobile/tablet/desktop

## Assumptions

- Authentication is not required
- Article data is stored locally in the browser
- Focus is on clean structure, CRUD functionality, and UX
- Sample articles are auto-added when storage is empty
- No backend API is needed

## Notes

The application prioritizes clarity and maintainability:
- Components are separated by responsibility
- CRUD logic is isolated in `lib/articles.ts`
- Types are centralized in `types/article.ts`
- Constants are managed in one place
- UI components are reusable and composable
- JSDoc comments document all exported functions
- Accessibility is built-in with ARIA labels
- Error boundary prevents crashes and provides recovery

For questions or issues, review the JSDoc comments in each file and follow the established patterns.