# Extending the Dublin Core Schema

This guide shows how to extend the base Dublin Core schema with custom fields for your specific needs.

## Why Extend?

While the 15 Dublin Core elements provide a solid foundation, you may need additional metadata for:

- Software version compatibility
- API endpoint documentation
- Platform-specific information
- Internal workflow data
- Custom taxonomies

## Extension Strategies

### 1. Using Dublin Core Qualified Terms

Dublin Core supports "qualified" terms that provide more specific versions of the core elements. You can add these without changing the core schema.

Example:

```yaml
---
# Core elements
title: "API Authentication Guide"
creator: "Jane Developer"
date: "2024-12-27"

# Qualified terms
created: "2024-12-20"      # More specific than 'date'
modified: "2024-12-27"     # Last modification
audience: "Developers"     # Target audience
---
```

Common qualified terms:
- `created`, `modified`, `valid` (refine `date`)
- `audience`, `educationLevel` (refine `description`)
- `extent`, `medium` (refine `format`)

### 2. Custom Namespace

Create your own namespace prefix for domain-specific metadata:

```yaml
---
# Dublin Core
title: "API Authentication Guide"
type: "TechArticle"

# Custom tech namespace (prefix: tech.)
tech.apiVersion: "v2"
tech.sdkVersion: "1.5.0"
tech.platform: "Node.js, Python"
tech.deprecated: false
tech.stability: "stable"
---
```

### 3. Mixed Approach

Combine both strategies:

```yaml
---
# Core Dublin Core
title: "User Authentication API"
subject: "API, security, OAuth"
description: "Complete guide to user authentication"
type: "TechArticle"
creator: "Jane Developer"
date: "2024-12-27"

# Qualified DC terms
audience: "Backend developers"
modified: "2024-12-27"

# Custom technical metadata
tech.apiVersion: "v2.1"
tech.endpoint: "/api/v2/auth"
tech.httpMethods: "POST, GET"
tech.authentication: "Bearer token"
tech.rateLimit: "100 requests/minute"

# Custom workflow metadata
workflow.status: "published"
workflow.reviewedBy: "John Smith"
workflow.category: "Authentication"
---
```

## Implementation

### Update Types

Add your custom fields to the TypeScript types:

```typescript
// types.ts
export interface DublinCoreMetadata {
  // ... existing fields
  
  // Qualified DC terms
  created?: string;
  modified?: string;
  audience?: string;
  
  // Custom tech namespace
  'tech.apiVersion'?: string;
  'tech.platform'?: string;
  'tech.deprecated'?: boolean;
}
```

### Update Transformation

Extend the metadata transformation to handle custom fields:

```typescript
// metadata.ts
export function dublinCoreToMetadata(
  frontmatter: DublinCoreMetadata,
  config: SiteConfig
): MetadataOutput {
  const { schemaOrg, openGraph, htmlMeta } = /* ... base transformation */;
  
  // Add custom tech fields to Schema.org
  if (frontmatter['tech.apiVersion']) {
    schemaOrg.version = frontmatter['tech.apiVersion'];
  }
  
  if (frontmatter['tech.platform']) {
    schemaOrg.softwareRequirements = frontmatter['tech.platform'];
  }
  
  // Add modified date if available
  if (frontmatter.modified) {
    schemaOrg.dateModified = frontmatter.modified;
  }
  
  return { schemaOrg, openGraph, htmlMeta };
}
```

### Content Collection Schema (Astro)

Update your content config:

```typescript
// src/content/config.ts
const docsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // Core DC
    title: z.string(),
    description: z.string(),
    
    // Qualified DC
    created: z.string().optional(),
    modified: z.string().optional(),
    audience: z.string().optional(),
    
    // Custom tech
    'tech.apiVersion': z.string().optional(),
    'tech.platform': z.string().optional(),
    'tech.deprecated': z.boolean().optional(),
  }),
});
```

## Schema.org Mapping for Common Extensions

Here are recommended Schema.org properties for common technical documentation needs:

| Custom Field | Schema.org Property | Type |
|-------------|-------------------|------|
| API Version | `version` | Text |
| Platform | `softwareRequirements` | Text |
| Programming Language | `programmingLanguage` | Text |
| Code Repository | `codeRepository` | URL |
| Installation | `softwareHelp` | Text/URL |
| License | `license` | URL |
| Dependencies | `softwareRequirements` | Text |
| Operating System | `operatingSystem` | Text |

Example:

```typescript
// Extended Schema.org for software documentation
const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  name: frontmatter.title,
  // ... standard fields
  
  // Software-specific
  version: frontmatter['tech.apiVersion'],
  programmingLanguage: frontmatter['tech.language'],
  operatingSystem: frontmatter['tech.os'],
  softwareRequirements: frontmatter['tech.dependencies'],
};
```

## Best Practices

1. **Namespace your extensions** - Use prefixes (e.g., `tech.`, `workflow.`) to avoid conflicts
2. **Document your schema** - Maintain a schema reference for your team
3. **Stay backward compatible** - Don't change core field meanings
4. **Validate extensions** - Use TypeScript and Zod schemas for type safety
5. **Consider standards** - Check if Schema.org has a property before creating custom ones
6. **Keep it simple** - Only add fields you actually use

## Example: Complete Extended Schema

```yaml
---
# Core Dublin Core (required)
title: "User Authentication API Reference"
subject: "API, authentication, security, OAuth2"
description: "Complete API reference for user authentication endpoints"
type: "TechArticle"
creator: "Jane Developer"
publisher: "Example Corp"
date: "2024-12-27"
identifier: "/docs/api/auth"
language: "en"

# Qualified Dublin Core
created: "2024-12-20"
modified: "2024-12-27"
audience: "Backend Developers"

# Technical metadata
tech.apiVersion: "v2.1.0"
tech.baseUrl: "https://api.example.com"
tech.authentication: "OAuth 2.0"
tech.rateLimit: "100 req/min"
tech.deprecated: false
tech.stability: "stable"

# Code-related
code.language: "JavaScript, Python, Ruby"
code.repository: "https://github.com/example/api-client"
code.license: "MIT"

# Workflow metadata
workflow.status: "published"
workflow.reviewedBy: "John Smith, Alice Chen"
workflow.approvedDate: "2024-12-26"
workflow.nextReview: "2025-03-27"
---
```

## Migration Path

If you're adding extensions to existing documentation:

1. Start with core Dublin Core only
2. Identify most-needed extensions through user research
3. Add extensions incrementally
4. Update transformation logic for each addition
5. Maintain backward compatibility with plain DC
