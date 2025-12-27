# Contributing

Thank you for your interest in contributing to Dublin Core Metadata Templates!

## Ways to Contribute

- **Bug Reports:** Open an issue describing the bug
- **Feature Requests:** Suggest new features or improvements
- **Documentation:** Improve guides, examples, or README
- **Code:** Add support for new frameworks or improve existing implementations
- **Examples:** Contribute real-world usage examples

## Development Setup

1. Fork the repository
2. Clone your fork
3. Install dependencies for the framework you're working on:

```bash
# For Next.js
cd nextjs-example
npm install

# For Astro
cd astro-example
npm install
```

## Adding a New Framework

To add support for a new framework (e.g., Hugo, Eleventy):

1. Create a new directory: `framework-name-example/`
2. Copy the shared utilities:
   ```bash
   mkdir framework-name-example/lib
   cp shared/types.ts framework-name-example/lib/
   cp shared/metadata.ts framework-name-example/lib/
   ```
3. Implement framework-specific components
4. Create example content
5. Add framework-specific README
6. Update main README with framework information

## Code Style

- Use TypeScript for type safety
- Follow existing code structure
- Add comments for complex logic
- Include JSDoc for public functions

## Testing

Before submitting:

1. Test locally with `npm run dev`
2. Verify metadata in browser dev tools
3. Check with online validators:
   - Google Rich Results Test
   - OpenGraph Debugger
4. Ensure no TypeScript errors

## Submitting Changes

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make your changes
3. Test thoroughly
4. Commit with clear message: `git commit -m "Add support for X"`
5. Push to your fork: `git push origin feature/my-feature`
6. Open a Pull Request

## Pull Request Guidelines

- Describe what your PR does
- Reference any related issues
- Include screenshots for UI changes
- Add tests if applicable
- Update documentation as needed

## Questions?

Open an issue for questions or discussions.
