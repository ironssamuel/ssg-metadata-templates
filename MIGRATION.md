# Migration Guide

This guide helps you migrate existing documentation sites to use Dublin Core metadata.

## Assessment

Before migrating, assess your current state:

### What metadata do you have?

Common existing patterns:

**Custom frontmatter:**
```yaml
---
title: My Doc
author: Jane
tags: api, rest
updated: 2024-12-27
---
```

**No frontmatter:**
Just markdown content with no metadata

**SEO plugins:**
Using Next.js `next-seo`, Gatsby `react-helmet`, or similar

**Hardcoded meta tags:**
Meta tags directly in layout components

### What do you need?

Identify your requirements:
- SEO optimization?
- Social media sharing?
- Content management?
- Search functionality?
- Analytics tracking?

## Migration Strategies

### Strategy 1: Gradual Migration (Recommended)

Migrate incrementally while maintaining existing functionality.

**Phase 1: Add Dublin Core alongside existing metadata**

```yaml
---
# Existing metadata
title: API Guide
author: Jane Developer
tags: api, rest

# New Dublin Core (map from existing)
dc.title: API Guide
dc.creator: Jane Developer
dc.subject: api, rest
dc.date: 2024-12-27
---
```

**Phase 2: Update components to use Dublin Core**

Create new components that read Dublin Core but fall back to old fields:

```typescript
function getTitle(frontmatter: any): string {
  return frontmatter['dc.title'] || frontmatter.title || 'Untitled';
}
```

**Phase 3: Remove old fields once all content migrated**

### Strategy 2: Big Bang Migration

Convert everything at once. Only viable for small sites.

**Step 1: Create mapping**
```typescript
const oldToNew = {
  title: 'dc.title',
  author: 'dc.creator',
  tags: 'dc.subject',
  description: 'dc.description',
  updated: 'dc.date',
};
```

**Step 2: Automated conversion script**
```typescript
// migrate-frontmatter.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

function migrateFrontmatter(filePath: string) {
  const content = fs.readFileSync(filePath, 'utf8');
  const { data, content: markdown } = matter(content);
  
  const newData: any = {};
  
  // Map old fields to Dublin Core
  if (data.title) newData['title'] = data.title;
  if (data.author) newData['creator'] = data.author;
  if (data.tags) newData['subject'] = Array.isArray(data.tags) 
    ? data.tags.join(', ') 
    : data.tags;
  if (data.description) newData['description'] = data.description;
  if (data.updated || data.date) newData['date'] = data.updated || data.date;
  
  // Add required fields if missing
  if (!newData.description) {
    newData.description = markdown.split('\n\n')[0].substring(0, 160);
  }
  
  // Write back
  const newContent = matter.stringify(markdown, newData);
  fs.writeFileSync(filePath, newContent);
}

// Run on all markdown files
const docsDir = './content';
const files = fs.readdirSync(docsDir);
files.forEach(file => {
  if (file.endsWith('.md')) {
    migrateFrontmatter(path.join(docsDir, file));
  }
});
```

## Field Mapping Reference

Map your existing fields to Dublin Core:

| Your Field | Dublin Core | Notes |
|-----------|-------------|-------|
| `title` | `title` | Direct mapping |
| `author` | `creator` | Person who created content |
| `tags` | `subject` | Comma-separate if array |
| `keywords` | `subject` | Same as tags |
| `description` | `description` | Excerpt or summary |
| `summary` | `description` | Same as description |
| `category` | `subject` | Add to keywords |
| `date` | `date` | Use most recent date |
| `published` | `date` | Publication date |
| `updated` | `date` | Or use qualified DC `modified` |
| `lastmod` | `date` | Or use qualified DC `modified` |
| `url` | `identifier` | Canonical URL/slug |
| `slug` | `identifier` | Path identifier |
| `permalink` | `identifier` | Same as slug |
| `lang` | `language` | Language code |
| `locale` | `language` | Extract language code |
| `image` | `image` | Social/hero image |
| `cover` | `image` | Same as image |
| `thumbnail` | `image` | Same as image |

## Framework-Specific Migrations

### From next-seo

**Before:**
```tsx
import { NextSeo } from 'next-seo';

export default function Page() {
  return (
    <>
      <NextSeo
        title="API Guide"
        description="Learn our API"
        openGraph={{
          title: 'API Guide',
          description: 'Learn our API',
          type: 'article',
        }}
      />
      <article>...</article>
    </>
  );
}
```

**After:**
```tsx
import MetadataHead from '../components/MetadataHead';

export default function Page({ frontmatter }) {
  return (
    <>
      <MetadataHead frontmatter={frontmatter} />
      <article>...</article>
    </>
  );
}

export async function getStaticProps() {
  // Load frontmatter from markdown
  const { data } = matter(mdContent);
  return { props: { frontmatter: data } };
}
```

### From Docusaurus

**Before (docusaurus.config.js):**
```javascript
module.exports = {
  themeConfig: {
    metadata: [
      {name: 'keywords', content: 'docs, api'},
      {name: 'description', content: 'Our docs'},
    ],
  },
};
```

**After (frontmatter):**
```yaml
---
title: API Documentation
subject: docs, api
description: Our comprehensive API documentation
type: TechArticle
---
```

### From VitePress

**Before:**
```yaml
---
title: API Guide
description: Learn our API
head:
  - - meta
    - property: og:title
      content: API Guide
  - - meta
    - property: og:description
      content: Learn our API
---
```

**After:**
```yaml
---
title: API Guide
description: Learn our API
type: TechArticle
creator: Jane Developer
date: 2024-12-27
---
```

Then use the Dublin Core component instead of manual head config.

## Data Quality Improvements

Use migration as opportunity to improve metadata:

### Add Missing Descriptions

```typescript
// Find docs without descriptions
const docsWithoutDesc = docs.filter(d => !d.frontmatter.description);

// Auto-generate from content
docsWithoutDesc.forEach(doc => {
  const firstPara = doc.content.split('\n\n')[0];
  const description = firstPara.substring(0, 160).trim();
  doc.frontmatter.description = description;
});
```

### Standardize Dates

```typescript
// Convert various date formats to ISO 8601
function standardizeDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
}
```

### Normalize Keywords

```typescript
// Ensure consistent keyword formatting
function normalizeKeywords(keywords: string | string[]): string {
  const arr = Array.isArray(keywords) 
    ? keywords 
    : keywords.split(/,|;/).map(k => k.trim());
  
  return arr
    .map(k => k.toLowerCase())
    .filter(k => k.length > 0)
    .join(', ');
}
```

## Validation After Migration

Run these checks after migrating:

### 1. Check all files have required fields

```typescript
import fs from 'fs';
import matter from 'gray-matter';

const requiredFields = ['title', 'description'];

function validateDocs(dir: string) {
  const files = fs.readdirSync(dir);
  const errors: string[] = [];
  
  files.forEach(file => {
    if (!file.endsWith('.md')) return;
    
    const content = fs.readFileSync(`${dir}/${file}`, 'utf8');
    const { data } = matter(content);
    
    requiredFields.forEach(field => {
      if (!data[field]) {
        errors.push(`${file}: Missing ${field}`);
      }
    });
  });
  
  if (errors.length > 0) {
    console.error('Validation errors:');
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
  
  console.log('✓ All docs validated');
}

validateDocs('./content');
```

### 2. Check metadata renders correctly

Visit each page and use the [testing guide](./TESTING.md) to verify metadata.

### 3. Test social sharing

Share a test page on social media platforms to verify OpenGraph works.

## Common Issues

### Issue: Lost SEO rankings after migration

**Cause:** URLs changed or meta tags missing

**Prevention:**
- Keep URLs identical (use same `identifier`)
- Ensure all meta tags present before deploying
- Use 301 redirects if URLs must change

### Issue: Images not showing in social previews

**Cause:** Relative image URLs not converted to absolute

**Fix:**
```typescript
// In migration script
if (data.image && !data.image.startsWith('http')) {
  newData.image = `https://example.com${data.image}`;
}
```

### Issue: Inconsistent date formats

**Cause:** Old content used various date formats

**Fix:**
```typescript
// Standardize all dates to ISO 8601
newData.date = new Date(data.date).toISOString().split('T')[0];
```

## Rollback Plan

Always have a rollback strategy:

1. **Backup:** Create git branch before migration
2. **Test:** Validate on staging before production
3. **Monitor:** Watch analytics for traffic drops
4. **Quick fix:** Keep old metadata logic as fallback

Example fallback:

```typescript
function getMetadata(frontmatter: any) {
  // Try Dublin Core first
  if (frontmatter.title && frontmatter.description) {
    return dublinCoreToMetadata(frontmatter, config);
  }
  
  // Fall back to old format
  return legacyToMetadata(frontmatter, config);
}
```

## Timeline

Suggested migration timeline:

**Week 1: Planning & Setup**
- Audit current metadata
- Install Dublin Core templates
- Create migration scripts

**Week 2: Pilot Migration**
- Migrate 10-20 pages
- Test thoroughly
- Gather feedback

**Week 3: Full Migration**
- Run migration scripts
- Validate all content
- Deploy to staging

**Week 4: Production & Monitoring**
- Deploy to production
- Monitor analytics
- Fix any issues

## Support

If you encounter issues during migration:

1. Check [TESTING.md](./TESTING.md) for validation
2. Review [EXTENDING.md](./EXTENDING.md) for custom fields
3. Open an issue on GitHub
