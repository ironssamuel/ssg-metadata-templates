# Astro Dublin Core Metadata Example

This example demonstrates how to transform Dublin Core frontmatter into Schema.org and OpenGraph metadata in an Astro project.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) with your browser to see the result.

## Project Structure

```
astro-example/
├── src/
│   ├── components/
│   │   └── MetadataHead.astro    # Metadata component
│   ├── config/
│   │   └── site.ts               # Site configuration
│   ├── content/
│   │   ├── config.ts             # Content collections config
│   │   └── docs/
│   │       └── getting-started.md # Example markdown
│   ├── layouts/
│   │   └── BaseLayout.astro      # Base page layout
│   ├── lib/
│   │   ├── metadata.ts           # Metadata transformation
│   │   └── types.ts              # TypeScript types
│   └── pages/
│       └── index.astro           # Example page
└── astro.config.mjs              # Astro configuration
```

## How It Works

1. **Content Collections** - Astro's type-safe content system with frontmatter validation
2. **Transformation** - `dublinCoreToMetadata()` converts DC to web standards
3. **Component** - `MetadataHead.astro` renders proper meta tags
4. **Layout** - `BaseLayout.astro` applies metadata to all pages

## Key Files

### `src/lib/metadata.ts`

Core transformation logic that converts Dublin Core elements to:
- Schema.org JSON-LD
- OpenGraph meta tags
- Standard HTML meta tags

### `src/components/MetadataHead.astro`

Astro component that renders all metadata:

```astro
---
import MetadataHead from '../components/MetadataHead.astro';

const { frontmatter } = Astro.props;
---

<head>
  <MetadataHead frontmatter={frontmatter} />
</head>
```

### `src/content/config.ts`

Type-safe content collections with schema validation:

```typescript
import { defineCollection, z } from 'astro:content';

const docsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // ... other Dublin Core elements
  }),
});
```

### `src/config/site.ts`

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

1. Add markdown files to `src/content/docs/` with Dublin Core frontmatter
2. Use Astro's Content Collections API to fetch content
3. Pass frontmatter to your layout
4. The layout includes `MetadataHead` component

Example page:

```astro
---
import { getCollection } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';

const doc = await getEntry('docs', 'my-doc');
const { Content } = await doc.render();
---

<BaseLayout frontmatter={doc.data}>
  <Content />
</BaseLayout>
```

## Content Collections Advantages

Astro's content collections provide:

- **Type Safety** - Automatic TypeScript types from schema
- **Validation** - Frontmatter validated at build time
- **Performance** - Content cached and optimized
- **Developer Experience** - Autocomplete for frontmatter fields

## Creating New Docs

Add new markdown files to `src/content/docs/`:

```markdown
---
title: "Your Title"
description: "Your description"
creator: "Your Name"
date: "2024-12-27"
# ... other Dublin Core fields
---

Your content here...
```

## Dynamic Routes

For multiple doc pages, create a dynamic route:

```astro
---
// src/pages/docs/[...slug].astro
import { getCollection } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const docs = await getCollection('docs');
  return docs.map(doc => ({
    params: { slug: doc.slug },
    props: { doc },
  }));
}

const { doc } = Astro.props;
const { Content } = await doc.render();
---

<BaseLayout frontmatter={doc.data}>
  <Content />
</BaseLayout>
```

## Validation

To verify your metadata:

1. **View Source** - Right-click page and select "View Page Source"
2. **Check Schema.org** - Look for `<script type="application/ld+json">`
3. **Check OpenGraph** - Look for `<meta property="og:*">`
4. **Test Sharing** - Use [OpenGraph Debugger](https://www.opengraph.xyz/)
5. **Test SEO** - Use [Google Rich Results Test](https://search.google.com/test/rich-results)

## Production Recommendations

For production use, consider:

- Adding MDX support for interactive components
- Implementing syntax highlighting (e.g., Shiki)
- Adding image optimization with Astro's Image component
- Creating dynamic sitemap generation
- Adding RSS feed support
- Implementing search functionality
- Adding analytics and monitoring
