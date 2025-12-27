# Dublin Core Metadata Templates

Transform Dublin Core frontmatter into Schema.org and OpenGraph markup for modern static site generators.

## Overview

This repository provides ready-to-use templates for converting Dublin Core metadata in your markdown frontmatter into proper Schema.org JSON-LD and OpenGraph meta tags. Perfect for technical documentation sites built with modern JAMstack frameworks.

## Supported Frameworks

- **Next.js** - React-based framework with static site generation
- **Astro** - Multi-framework SSG with zero-JS by default

## Dublin Core Schema

This implementation uses the following Dublin Core elements mapped to web standards:

| DC Element | Schema.org | OpenGraph | Notes |
|------------|-----------|-----------|-------|
| `title` | `name` | `og:title` | Also maps to `<title>` tag |
| `subject` | `keywords` | - | Comma-separated keywords |
| `description` | `description` | `og:description` | Also maps to meta description |
| `type` | `@type` | `og:type` | Schema.org type selection |
| `coverage` | `spatialCoverage` or `temporalCoverage` | - | Spatial or temporal characteristics |
| `creator` | `author` | `article:author` | Person or Organization |
| `publisher` | `publisher` | - | Organization |
| `contributor` | `contributor` | - | Additional contributors |
| `date` | `datePublished` | `article:published_time` | ISO 8601 format |
| `identifier` | `url` | `og:url` | Canonical URL slug |
| `language` | `inLanguage` | `og:locale` | Language code (e.g., 'en') |
| `image` | - | `og:image` | Path to social image |
| `image-alt` | - | `og:image:alt` | Image description |

## Example Frontmatter

```yaml
---
title: "Getting Started with the API"
subject: "API, authentication, REST"
description: "Learn how to authenticate and make your first API call"
type: "TechArticle"
coverage: "2024-present"
creator: "Jane Developer"
publisher: "Example Corp"
contributor: "John Smith"
date: 2024-12-27
identifier: /docs/getting-started
language: en
image: /images/api-guide-hero.png
image-alt: "API authentication flow diagram"
---
```

## Quick Start

### Next.js

```bash
cd nextjs-example
npm install
npm run dev
```

Visit `http://localhost:3000` to see the example in action.

### Astro

```bash
cd astro-example
npm install
npm run dev
```

Visit `http://localhost:4321` to see the example in action.

## Features

- ✅ Type-safe TypeScript implementations
- ✅ Proper Schema.org JSON-LD generation
- ✅ Complete OpenGraph meta tags
- ✅ SEO-friendly HTML meta tags
- ✅ Support for multiple content types (Article, TechArticle, HowTo, etc.)
- ✅ Automatic locale formatting (en → en_US)
- ✅ Array handling for keywords/tags
- ✅ Configurable site defaults

## Documentation

Each framework directory contains:
- Working example site
- Utility functions for metadata transformation
- TypeScript types
- Component examples
- Configuration templates

## License

MIT
