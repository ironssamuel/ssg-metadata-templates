import type {
  DublinCoreMetadata,
  SiteConfig,
  MetadataOutput,
  SchemaOrgData,
  OpenGraphData,
} from './types';

/**
 * Converts Dublin Core metadata to Schema.org, OpenGraph, and HTML meta tags
 */
export function dublinCoreToMetadata(
  frontmatter: DublinCoreMetadata,
  config: SiteConfig
): MetadataOutput {
  const url = frontmatter.identifier
    ? `${config.siteUrl}${frontmatter.identifier}`
    : config.siteUrl;

  // Determine if coverage is spatial or temporal
  const isTemporal = frontmatter.coverage?.match(/^\d{4}|present|century|era/i);

  // Build Schema.org JSON-LD
  const schemaOrg: SchemaOrgData = {
    '@context': 'https://schema.org',
    '@type': frontmatter.type || config.defaultType || 'Article',
    name: frontmatter.title,
    url,
  };

  if (frontmatter.description) {
    schemaOrg.description = frontmatter.description;
  }

  if (frontmatter.creator) {
    schemaOrg.author = {
      '@type': 'Person',
      name: frontmatter.creator,
    };
  }

  if (frontmatter.publisher) {
    schemaOrg.publisher = {
      '@type': 'Organization',
      name: frontmatter.publisher,
    };
  }

  if (frontmatter.contributor) {
    schemaOrg.contributor = {
      '@type': 'Person',
      name: frontmatter.contributor,
    };
  }

  if (frontmatter.date) {
    schemaOrg.datePublished = frontmatter.date;
  }

  if (frontmatter.subject) {
    schemaOrg.keywords = frontmatter.subject;
  }

  if (frontmatter.language) {
    schemaOrg.inLanguage = frontmatter.language;
  }

  if (frontmatter.coverage) {
    if (isTemporal) {
      schemaOrg.temporalCoverage = frontmatter.coverage;
    } else {
      schemaOrg.spatialCoverage = frontmatter.coverage;
    }
  }

  // Build OpenGraph tags
  const ogType = mapSchemaTypeToOG(frontmatter.type || config.defaultType || 'Article');
  
  const openGraph: OpenGraphData = {
    'og:title': frontmatter.title,
    'og:type': ogType,
    'og:url': url,
  };

  if (frontmatter.description) {
    openGraph['og:description'] = frontmatter.description;
  }

  if (config.siteName) {
    openGraph['og:site_name'] = config.siteName;
  }

  // Convert language code to locale (en → en_US)
  const locale = formatLocale(frontmatter.language || config.defaultLanguage || 'en');
  openGraph['og:locale'] = locale;

  if (frontmatter.image) {
    openGraph['og:image'] = frontmatter.image.startsWith('http')
      ? frontmatter.image
      : `${config.siteUrl}${frontmatter.image}`;
  }

  if (frontmatter['image-alt']) {
    openGraph['og:image:alt'] = frontmatter['image-alt'];
  }

  // Add article-specific tags
  if (ogType === 'article') {
    if (frontmatter.date) {
      openGraph['article:published_time'] = frontmatter.date;
    }

    if (frontmatter.creator) {
      openGraph['article:author'] = frontmatter.creator;
    }

    if (frontmatter.subject) {
      openGraph['article:tag'] = frontmatter.subject
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);
    }
  }

  return {
    schemaOrg,
    openGraph,
    htmlMeta: {
      title: frontmatter.title,
      description: frontmatter.description,
    },
  };
}

/**
 * Maps Schema.org types to OpenGraph types
 */
function mapSchemaTypeToOG(schemaType: string): string {
  const mapping: Record<string, string> = {
    Article: 'article',
    TechArticle: 'article',
    NewsArticle: 'article',
    BlogPosting: 'article',
    HowTo: 'article',
    WebPage: 'website',
    WebSite: 'website',
  };

  return mapping[schemaType] || 'website';
}

/**
 * Formats language code to locale (e.g., 'en' → 'en_US')
 */
function formatLocale(language: string): string {
  const localeMap: Record<string, string> = {
    en: 'en_US',
    es: 'es_ES',
    fr: 'fr_FR',
    de: 'de_DE',
    it: 'it_IT',
    pt: 'pt_BR',
    ja: 'ja_JP',
    zh: 'zh_CN',
    ko: 'ko_KR',
    ru: 'ru_RU',
  };

  // If already in locale format (e.g., 'en_US'), return as-is
  if (language.includes('_')) {
    return language;
  }

  return localeMap[language] || `${language}_${language.toUpperCase()}`;
}
