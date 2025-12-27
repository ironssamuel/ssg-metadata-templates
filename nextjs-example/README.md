# Next.js Dublin Core Metadata Example

This example demonstrates how to transform Dublin Core frontmatter into Schema.org and OpenGraph metadata in a Next.js application.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
nextjs-example/
├── components/
│   └── MetadataHead.tsx      # Metadata component for <head>
├── config/
│   └── site.ts               # Site configuration
├── content/
│   └── getting-started.md    # Example markdown with frontmatter
├── lib/
│   ├── metadata.ts           # Metadata transformation utilities
│   └── types.ts              # TypeScript type definitions
├── pages/
│   ├── _app.tsx              # App wrapper
│   └── index.tsx             # Example page
└── styles/
    └── globals.css           # Global styles
```

## How It Works

1. **Frontmatter** - Markdown files include Dublin Core metadata in YAML frontmatter
2. **Parsing** - `gray-matter` extracts frontmatter from markdown files
3. **Transformation** - `dublinCoreToMetadata()` converts DC to web standards
4. **Rendering** - `MetadataHead` component outputs proper meta tags

## Key Files

### `lib/metadata.ts`

Core transformation logic that converts Dublin Core elements to:
- Schema.org JSON-LD
- OpenGraph meta tags
- Standard HTML meta tags

### `components/MetadataHead.tsx`

React component that renders all metadata in the document `<head>`:

```tsx
import MetadataHead from '../components/MetadataHead';

export default function Page({ frontmatter }) {
  return (
    <>
      <MetadataHead frontmatter={frontmatter} />
      {/* Page content */}
    </>
  );
}
```

### `config/site.ts`

Site-wide configuration:

```typescript
export const siteConfig = {
  siteUrl: 'https://example.com',
  siteName: 'My Documentation Site',
  defaultLanguage: 'en',
  defaultType: 'TechArticle',
};
```

## Using with Your Content

1. Create markdown files in `content/` with Dublin Core frontmatter
2. Use `getStaticProps` to read and parse the files
3. Pass frontmatter to `MetadataHead` component
4. Render your content

Example:

```tsx
import matter from 'gray-matter';
import MetadataHead from '../components/MetadataHead';

export default function DocPage({ frontmatter, content }) {
  return (
    <>
      <MetadataHead frontmatter={frontmatter} />
      <article dangerouslySetInnerHTML={{ __html: content }} />
    </>
  );
}

export async function getStaticProps() {
  const fileContents = fs.readFileSync('content/doc.md', 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    props: {
      frontmatter: data,
      content: markdownToHtml(content),
    },
  };
}
```

## Validation

To verify your metadata is working:

1. **View Source** - Right-click page and select "View Page Source"
2. **Check Schema.org** - Look for `<script type="application/ld+json">`
3. **Check OpenGraph** - Look for `<meta property="og:*">`
4. **Test Sharing** - Use [OpenGraph Debugger](https://www.opengraph.xyz/)
5. **Test SEO** - Use [Google Rich Results Test](https://search.google.com/test/rich-results)

## Production Recommendations

For production use, consider:

- Using a proper markdown parser like `remark` or `marked`
- Adding markdown plugins for syntax highlighting
- Implementing dynamic routes for multiple docs
- Adding sitemap generation
- Optimizing images with `next/image`
- Adding RSS feed generation
