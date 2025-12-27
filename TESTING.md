# Testing Your Metadata Implementation

This guide covers how to validate and test your Dublin Core to Schema.org/OpenGraph implementation.

## Manual Testing

### 1. View Page Source

The most basic test - right-click any page and select "View Page Source" (or `Ctrl+U`/`Cmd+U`).

Look for:

```html
<!-- HTML Meta Tags -->
<title>Getting Started with the API</title>
<meta name="description" content="Learn how to authenticate..." />

<!-- OpenGraph Tags -->
<meta property="og:title" content="Getting Started with the API" />
<meta property="og:description" content="Learn how to authenticate..." />
<meta property="og:type" content="article" />
<meta property="og:url" content="https://example.com/docs/getting-started" />

<!-- Schema.org JSON-LD -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "name": "Getting Started with the API",
  "description": "Learn how to authenticate...",
  "author": {
    "@type": "Person",
    "name": "Jane Developer"
  }
}
</script>
```

### 2. Browser DevTools

Open DevTools (`F12`), then:

**Elements Tab:**
- Navigate to `<head>` section
- Verify all meta tags are present
- Check for duplicate tags

**Console Tab:**
- Run: `document.querySelector('script[type="application/ld+json"]').textContent`
- Verify JSON is valid

## Online Validation Tools

### Google Rich Results Test

**URL:** https://search.google.com/test/rich-results

Tests Schema.org structured data and shows how Google will display your content.

**What it validates:**
- Schema.org JSON-LD syntax
- Required properties for specific types
- Google's understanding of your content
- Potential issues or warnings

**How to use:**
1. Enter your URL or paste HTML
2. Click "Test URL" or "Test Code"
3. Review results and fix any errors

### OpenGraph Debugger

**URL:** https://www.opengraph.xyz/

Shows how your content appears when shared on social media.

**What it validates:**
- OpenGraph meta tags
- Social media preview rendering
- Missing or incorrect tags

**How to use:**
1. Enter your URL
2. View preview for different platforms
3. Check for warnings

### Facebook Sharing Debugger

**URL:** https://developers.facebook.com/tools/debug/

Facebook's official tool for OpenGraph debugging.

**What it validates:**
- OpenGraph tags Facebook recognizes
- Preview on Facebook
- Scraping errors
- Cache issues

**How to use:**
1. Enter your URL
2. Click "Debug"
3. Use "Scrape Again" to clear cache

### Twitter Card Validator

**URL:** https://cards-dev.twitter.com/validator

Tests Twitter-specific meta tags (which build on OpenGraph).

**What it validates:**
- Twitter Card tags
- Preview on Twitter
- Image requirements

### LinkedIn Post Inspector

**URL:** https://www.linkedin.com/post-inspector/

Tests how posts appear on LinkedIn.

**What it validates:**
- OpenGraph tags for LinkedIn
- Image and title display
- Cache status

## Automated Testing

### JSON-LD Validation Script

Create a test script to validate Schema.org JSON-LD:

```javascript
// test-schema.js
import { JSDOM } from 'jsdom';
import Ajv from 'ajv';

async function validateSchemaOrg(html) {
  const dom = new JSDOM(html);
  const script = dom.window.document.querySelector('script[type="application/ld+json"]');
  
  if (!script) {
    throw new Error('No Schema.org JSON-LD found');
  }
  
  const schemaData = JSON.parse(script.textContent);
  
  // Basic validation
  if (!schemaData['@context']) {
    throw new Error('Missing @context');
  }
  
  if (!schemaData['@type']) {
    throw new Error('Missing @type');
  }
  
  if (!schemaData.name) {
    throw new Error('Missing required "name" property');
  }
  
  console.log('✓ Schema.org validation passed');
  return schemaData;
}
```

### OpenGraph Validation Script

```javascript
// test-opengraph.js
import { JSDOM } from 'jsdom';

function validateOpenGraph(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  
  const requiredTags = ['og:title', 'og:type', 'og:url'];
  const recommendedTags = ['og:description', 'og:image'];
  
  const errors = [];
  const warnings = [];
  
  requiredTags.forEach(tag => {
    const meta = doc.querySelector(`meta[property="${tag}"]`);
    if (!meta) {
      errors.push(`Missing required tag: ${tag}`);
    }
  });
  
  recommendedTags.forEach(tag => {
    const meta = doc.querySelector(`meta[property="${tag}"]`);
    if (!meta) {
      warnings.push(`Missing recommended tag: ${tag}`);
    }
  });
  
  if (errors.length > 0) {
    console.error('✗ OpenGraph validation failed:');
    errors.forEach(err => console.error(`  - ${err}`));
  } else {
    console.log('✓ OpenGraph validation passed');
  }
  
  if (warnings.length > 0) {
    console.warn('⚠ OpenGraph warnings:');
    warnings.forEach(warn => console.warn(`  - ${warn}`));
  }
  
  return { errors, warnings };
}
```

### Integration Tests (Playwright)

```javascript
// tests/metadata.spec.js
import { test, expect } from '@playwright/test';

test('should have correct Schema.org metadata', async ({ page }) => {
  await page.goto('/');
  
  // Get JSON-LD content
  const schemaScript = await page.locator('script[type="application/ld+json"]');
  const schemaText = await schemaScript.textContent();
  const schema = JSON.parse(schemaText);
  
  // Validate required fields
  expect(schema['@context']).toBe('https://schema.org');
  expect(schema['@type']).toBeTruthy();
  expect(schema.name).toBeTruthy();
});

test('should have correct OpenGraph tags', async ({ page }) => {
  await page.goto('/');
  
  // Check required OG tags
  const ogTitle = await page.locator('meta[property="og:title"]');
  await expect(ogTitle).toHaveAttribute('content');
  
  const ogType = await page.locator('meta[property="og:type"]');
  await expect(ogType).toHaveAttribute('content');
  
  const ogUrl = await page.locator('meta[property="og:url"]');
  await expect(ogUrl).toHaveAttribute('content');
});

test('should have correct HTML meta tags', async ({ page }) => {
  await page.goto('/');
  
  // Check title
  await expect(page).toHaveTitle(/Getting Started/);
  
  // Check description
  const description = await page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute('content');
});
```

## Checklist

Use this checklist for each page:

### HTML Meta Tags
- [ ] `<title>` tag is present and accurate
- [ ] `<meta name="description">` is present
- [ ] Description is 150-160 characters
- [ ] No duplicate meta tags

### OpenGraph
- [ ] `og:title` present
- [ ] `og:description` present
- [ ] `og:type` present and correct
- [ ] `og:url` present and is canonical
- [ ] `og:image` present (if applicable)
- [ ] `og:image:alt` present (if image present)
- [ ] `og:locale` present
- [ ] Article tags present for article type

### Schema.org
- [ ] JSON-LD script tag present
- [ ] Valid JSON syntax
- [ ] `@context` is https://schema.org
- [ ] `@type` is appropriate
- [ ] `name` property present
- [ ] `description` present
- [ ] `author` present and properly structured
- [ ] `datePublished` present (if applicable)
- [ ] No syntax errors

### Content Quality
- [ ] Title is descriptive and unique
- [ ] Description accurately summarizes content
- [ ] Keywords are relevant
- [ ] Creator/author information is accurate
- [ ] Date is in ISO 8601 format
- [ ] URL is canonical and correct

## Common Issues

### Issue: Duplicate Meta Tags

**Symptom:** Multiple tags with same property appear in source

**Cause:** Multiple sources adding the same tag

**Fix:** Ensure only one source of truth for metadata

### Issue: Invalid JSON-LD

**Symptom:** Console errors or validation fails

**Cause:** Unescaped quotes, missing commas, incorrect structure

**Fix:** Validate JSON with a linter, use proper escaping

### Issue: OG Image Not Showing

**Symptom:** Social media preview shows no image

**Causes:**
- Image URL is relative instead of absolute
- Image doesn't meet size requirements
- Image returns 404

**Fixes:**
- Use absolute URLs: `https://example.com/image.png`
- Ensure image is 1200x630px or larger
- Verify image is accessible

### Issue: Cache Problems

**Symptom:** Old metadata shows on social platforms

**Cause:** Platform cache hasn't updated

**Fixes:**
- Use platform debugging tools to scrape again
- Add query parameter: `?v=2` to force update
- Wait 24 hours for automatic cache refresh

## Continuous Monitoring

Set up automated monitoring:

```javascript
// monitoring/check-metadata.js
import fetch from 'node-fetch';
import { JSDOM } from 'jsdom';

async function checkMetadata(url) {
  const response = await fetch(url);
  const html = await response.text();
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  
  const checks = {
    hasTitle: !!doc.querySelector('title'),
    hasDescription: !!doc.querySelector('meta[name="description"]'),
    hasOGTitle: !!doc.querySelector('meta[property="og:title"]'),
    hasSchemaOrg: !!doc.querySelector('script[type="application/ld+json"]'),
  };
  
  const passed = Object.values(checks).every(Boolean);
  
  if (!passed) {
    console.error(`Metadata issues on ${url}:`, checks);
    process.exit(1);
  }
  
  console.log(`✓ All metadata checks passed for ${url}`);
}

// Run on deployment
checkMetadata('https://example.com');
```

Add to your CI/CD pipeline to catch issues before deployment.
