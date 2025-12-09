# CLAUDE.md - AI Assistant Guide for Webflow-Dashboard

## Project Overview

**Webflow-Dashboard** is a dashboard application for managing and visualizing Webflow site data, analytics, and workflows.

### Tech Stack
- **Framework**: [To be determined - likely React/Next.js/Vue]
- **Language**: TypeScript/JavaScript
- **Styling**: CSS/Tailwind/Styled Components
- **API Integration**: Webflow API
- **State Management**: [To be determined]
- **Build Tool**: [To be determined]

---

## Repository Structure

```
Webflow-Dashboard/
├── src/                    # Source code
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components/routes
│   ├── services/          # API services and integrations
│   ├── utils/             # Utility functions
│   ├── hooks/             # Custom React hooks (if React)
│   ├── types/             # TypeScript type definitions
│   ├── styles/            # Global styles and themes
│   └── config/            # Configuration files
├── public/                # Static assets
├── tests/                 # Test files
│   ├── unit/             # Unit tests
│   ├── integration/      # Integration tests
│   └── e2e/              # End-to-end tests
├── docs/                  # Documentation
├── scripts/              # Build and deployment scripts
├── .github/              # GitHub workflows and templates
└── CLAUDE.md             # This file

```

---

## Development Workflow

### Getting Started
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Webflow-Dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   - Add required API keys (Webflow API key, etc.)

4. **Run development server**
   ```bash
   npm run dev
   ```

### Branch Strategy
- **main**: Production-ready code
- **develop**: Development branch for integration
- **feature/***: New features (`feature/user-authentication`)
- **fix/***: Bug fixes (`fix/api-timeout-error`)
- **refactor/***: Code refactoring (`refactor/api-service-structure`)
- **claude/***: AI-assisted development branches

### Commit Conventions
Follow conventional commits format:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, no logic change)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example: `feat: add Webflow site analytics dashboard`

---

## Code Conventions

### TypeScript/JavaScript
- **Use TypeScript** for all new code
- **Prefer functional components** over class components (React)
- **Use arrow functions** for consistency
- **Avoid `any` type** - use proper typing
- **Use async/await** over promises when possible

### Naming Conventions
- **Components**: PascalCase (`UserDashboard.tsx`)
- **Utilities/Hooks**: camelCase (`useWebflowData.ts`, `formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Types/Interfaces**: PascalCase with descriptive names (`WebflowSiteData`, `ApiResponse`)

### File Organization
- One component per file
- Co-locate related files (component + styles + tests)
- Group by feature rather than type when appropriate

### API Integration
- **Centralize API calls** in `src/services/`
- **Use environment variables** for API keys and endpoints
- **Implement error handling** for all API calls
- **Add retry logic** for transient failures
- **Cache responses** when appropriate

### Error Handling
```typescript
try {
  const data = await fetchWebflowData();
  return data;
} catch (error) {
  console.error('Error fetching Webflow data:', error);
  throw new Error('Failed to fetch data');
}
```

### State Management
- Use appropriate state management (Context API, Redux, Zustand, etc.)
- Keep state as local as possible
- Lift state only when necessary

---

## AI Assistant Guidelines

### When Working on This Codebase

#### 1. Always Read Before Modifying
- **NEVER** propose changes to code you haven't read
- Use `Read` tool to examine files before editing
- Understand the context and existing patterns

#### 2. Maintain Consistency
- Follow existing code style and patterns
- Match the naming conventions used in the project
- Respect the established architecture

#### 3. API Integration Best Practices
- Store API keys in environment variables (`.env.local`)
- Never commit sensitive credentials
- Use the Webflow API responsibly (respect rate limits)
- Document API endpoints and their purposes

#### 4. Testing Requirements
- Write tests for new features
- Update tests when modifying existing code
- Run tests before committing: `npm test`
- Aim for meaningful test coverage, not just high numbers

#### 5. Documentation
- Update README.md when adding new features
- Document complex logic with comments
- Keep this CLAUDE.md file updated as the project evolves
- Add JSDoc comments for public APIs

#### 6. Security Considerations
- **Never expose API keys** in code
- **Validate user input** on both client and server
- **Sanitize data** before rendering
- **Use HTTPS** for all API calls
- **Implement authentication** for sensitive operations

#### 7. Performance Optimization
- Lazy load components when appropriate
- Optimize images and assets
- Implement pagination for large datasets
- Use memoization for expensive computations
- Monitor bundle size

#### 8. Accessibility (a11y)
- Use semantic HTML
- Provide alt text for images
- Ensure keyboard navigation works
- Maintain proper heading hierarchy
- Test with screen readers

#### 9. Error Recovery
- Provide meaningful error messages to users
- Implement fallback UI for errors
- Log errors for debugging
- Handle edge cases gracefully

#### 10. Before Committing
- Run linter: `npm run lint`
- Run tests: `npm test`
- Check for console errors
- Review your changes with `git diff`
- Write a clear commit message

### Common Tasks

#### Adding a New Component
1. Create component file in `src/components/`
2. Define TypeScript interfaces for props
3. Implement the component
4. Add unit tests
5. Export from `index.ts` if needed

#### Adding a New API Service
1. Create service file in `src/services/`
2. Define request/response types
3. Implement error handling
4. Add retry logic for transient failures
5. Document the service usage

#### Adding a New Page/Route
1. Create page component in `src/pages/`
2. Define route in router configuration
3. Add navigation link if needed
4. Implement loading and error states
5. Add meta tags for SEO

### Debugging Tips
- Check browser console for errors
- Use React DevTools (if React) for component inspection
- Check network tab for API call failures
- Verify environment variables are loaded
- Check Webflow API status if integration fails

---

## Webflow API Integration

### Authentication
- Use API token from environment variables
- Store in `.env.local` as `WEBFLOW_API_KEY`
- Include in Authorization header: `Bearer ${API_KEY}`

### Common Endpoints
- **Sites**: `/sites` - List all sites
- **Collections**: `/sites/{site_id}/collections` - Get collections
- **Items**: `/collections/{collection_id}/items` - Get collection items
- **Publish**: `/sites/{site_id}/publish` - Publish site

### Rate Limiting
- Webflow API has rate limits
- Implement exponential backoff for retries
- Cache responses when possible
- Show loading states to users

### Error Codes
- `400` - Bad Request (check parameters)
- `401` - Unauthorized (check API key)
- `404` - Not Found (verify resource ID)
- `429` - Rate Limited (implement retry with backoff)
- `500` - Server Error (retry with backoff)

---

## Environment Variables

Required environment variables (add to `.env.local`):

```env
# Webflow API
WEBFLOW_API_KEY=your_api_key_here

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Optional: Analytics, monitoring, etc.
```

**NEVER commit `.env.local` or any file containing secrets!**

---

## Testing Strategy

### Unit Tests
- Test individual components and functions
- Mock external dependencies
- Focus on logic and edge cases

### Integration Tests
- Test component interactions
- Test API service integrations
- Verify data flow

### E2E Tests
- Test critical user flows
- Test on different browsers
- Automate with CI/CD

---

## CI/CD Pipeline

### GitHub Actions Workflow
1. **Lint**: Check code style
2. **Test**: Run all tests
3. **Build**: Verify build succeeds
4. **Deploy**: Deploy to staging/production

### Pre-commit Hooks
- Run linter
- Run type checking
- Format code
- Run unit tests (optional)

---

## Common Patterns

### Fetching Data
```typescript
import { useEffect, useState } from 'react';
import { fetchWebflowSites } from '@/services/webflow';

function useSites() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSites() {
      try {
        const data = await fetchWebflowSites();
        setSites(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    loadSites();
  }, []);

  return { sites, loading, error };
}
```

### Error Boundaries
```typescript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

---

## Resources

### Webflow API Documentation
- [Webflow API Reference](https://developers.webflow.com/)
- [API Rate Limits](https://developers.webflow.com/docs/rate-limits)
- [Authentication Guide](https://developers.webflow.com/docs/authentication)

### Development Resources
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/) (if using React)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## Troubleshooting

### Common Issues

**API Key Not Working**
- Verify key is in `.env.local`
- Restart development server after adding env vars
- Check key has correct permissions in Webflow

**Build Failures**
- Clear cache: `npm run clean` or `rm -rf .next`
- Delete `node_modules` and reinstall
- Check for TypeScript errors: `npm run type-check`

**Import Errors**
- Check file paths are correct
- Verify exports are properly defined
- Check TypeScript path aliases in `tsconfig.json`

---

## Project Evolution

This CLAUDE.md file should be updated as the project evolves:
- When new patterns emerge, document them
- When dependencies change, update the tech stack section
- When workflows change, update the development workflow
- When new best practices are adopted, add them

**Last Updated**: 2025-12-09
**Version**: 1.0.0 (Initial template for new repository)

---

## Quick Reference for AI Assistants

✅ **DO**
- Read files before modifying
- Follow existing patterns
- Write tests for new code
- Use TypeScript
- Handle errors gracefully
- Document complex logic
- Keep security in mind
- Update this file when patterns change

❌ **DON'T**
- Commit API keys or secrets
- Modify code without reading it first
- Use `any` type in TypeScript
- Skip error handling
- Ignore accessibility
- Over-engineer solutions
- Add unnecessary dependencies
- Create files when editing existing ones would work
