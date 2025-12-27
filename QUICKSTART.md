# Quick Start Guide

Get up and running with Dublin Core metadata in 5 minutes.

## Choose Your Framework

### Next.js

```bash
cd nextjs-example
npm install
npm run dev
```

Visit http://localhost:3000

### Astro

```bash
cd astro-example
npm install
npm run dev
```

Visit http://localhost:4321

## Verify It's Working

1. Open the example page in your browser
2. Right-click and select "View Page Source"
3. Look for these three sections in the `<head>`:

**HTML Meta Tags:**
```html
<title>Getting Started with the API</title>
<meta name="description" content="Learn how to authenticate..." />
```

**OpenGraph Tags:**
```html
<meta property="og:title" content="Getting Started with the API" />
<meta property="og:type" content="article" />
```

**Schema.org JSON-LD:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "name": "Getting Started with the API"
}
</script>
```

## Add Your Own Content

### Next.js

1. Create a markdown file in `content/`:

```markdown
---
title: "My New Doc"
description: "My awesome documentation"
creator: "Your Name"
date: "2024-12-27"
type: "TechArticle"
---

# My New Doc

Your content here...
```

2. Load it in your page:

```typescript
// pages/my-doc.tsx
import matter from 'gray-matter';
import MetadataHead from '../components/MetadataHead';

export default function MyDoc({ frontmatter }) {
  return (
    <>
      <MetadataHead frontmatter={frontmatter} />
      {/* Your content */}
    </>
  );
}

export async function getStaticProps() {
  const content = fs.readFileSync('content/my-doc.md', 'utf8');
  const { data } = matter(content);
  return { props: { frontmatter: data } };
}
```

### Astro

1. Add markdown to `src/content/docs/`:

```markdown
---
title: "My New Doc"
description: "My awesome documentation"
creator: "Your Name"
date: "2024-12-27"
type: "TechArticle"
---

# My New Doc

Your content here...
```

2. Create a page:

```astro
---
// src/pages/my-doc.astro
import { getEntry } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';

const doc = await getEntry('docs', 'my-doc');
const { Content } = await doc.render();
---

<BaseLayout frontmatter={doc.data}>
  <Content />
</BaseLayout>
```

## Configure Your Site

Edit the site config file:

**Next.js:** `config/site.ts`
**Astro:** `src/config/site.ts`

```typescript
export const siteConfig = {
  siteUrl: 'https://your-domain.com',  // Change this!
  siteName: 'Your Site Name',          // And this!
  defaultLanguage: 'en',
  defaultType: 'TechArticle',
};
```

## Test Your Metadata

Use these tools to validate:

1. **Google Rich Results Test**
   - https://search.google.com/test/rich-results
   - Paste your URL or HTML
   - Check for errors

2. **OpenGraph Debugger**
   - https://www.opengraph.xyz/
   - Enter your URL
   - View social preview

3. **Browser DevTools**
   - Press F12
   - Go to Elements tab
   - Inspect `<head>` section

## Next Steps

- Read [README.md](./README.md) for full documentation
- Check [EXTENDING.md](./EXTENDING.md) to add custom fields
- See [TESTING.md](./TESTING.md) for validation strategies
- Review [MIGRATION.md](./MIGRATION.md) if you have existing content

## Common Issues

**Issue:** Meta tags not showing
- Make sure component is imported
- Check that frontmatter is being passed correctly

**Issue:** JSON-LD syntax error
- Validate your frontmatter YAML
- Check for special characters in strings

**Issue:** Images not displaying in social previews
- Use absolute URLs: `https://example.com/image.png`
- Ensure image is at least 1200x630px

## Getting Help

1. Check the example implementations
2. Review the framework-specific READMEs
3. Open an issue on GitHub
4. Refer to the documentation guides

Happy documenting! 🚀
