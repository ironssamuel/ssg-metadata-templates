/**
 * Dublin Core metadata schema for frontmatter
 */
export interface DublinCoreMetadata {
  /** Title of the resource */
  title: string;
  
  /** Comma-separated keywords or subjects */
  subject?: string;
  
  /** Description of the resource */
  description: string;
  
  /** Schema.org type (Article, TechArticle, HowTo, etc.) */
  type?: string;
  
  /** Spatial or temporal coverage */
  coverage?: string;
  
  /** Primary creator/author */
  creator?: string;
  
  /** Publisher of the resource */
  publisher?: string;
  
  /** Additional contributors */
  contributor?: string;
  
  /** Publication date (ISO 8601 format) */
  date?: string;
  
  /** Canonical slug/identifier */
  identifier?: string;
  
  /** Language code (e.g., 'en', 'es') */
  language?: string;
  
  /** Path to social sharing image */
  image?: string;
  
  /** Alt text for social sharing image */
  'image-alt'?: string;
}

/**
 * Schema.org structured data
 */
export interface SchemaOrgData {
  '@context': 'https://schema.org';
  '@type': string;
  name: string;
  description?: string;
  author?: {
    '@type': 'Person' | 'Organization';
    name: string;
  };
  publisher?: {
    '@type': 'Organization';
    name: string;
  };
  contributor?: {
    '@type': 'Person' | 'Organization';
    name: string;
  };
  datePublished?: string;
  keywords?: string;
  inLanguage?: string;
  url?: string;
  spatialCoverage?: string;
  temporalCoverage?: string;
}

/**
 * OpenGraph meta tags
 */
export interface OpenGraphData {
  'og:title': string;
  'og:description'?: string;
  'og:type': string;
  'og:url'?: string;
  'og:site_name'?: string;
  'og:locale'?: string;
  'og:image'?: string;
  'og:image:alt'?: string;
  'article:published_time'?: string;
  'article:author'?: string;
  'article:tag'?: string[];
}

/**
 * Site configuration
 */
export interface SiteConfig {
  /** Base URL of the site */
  siteUrl: string;
  
  /** Site name for OpenGraph */
  siteName: string;
  
  /** Default language */
  defaultLanguage?: string;
  
  /** Default OpenGraph type */
  defaultType?: string;
}

/**
 * Combined metadata output
 */
export interface MetadataOutput {
  schemaOrg: SchemaOrgData;
  openGraph: OpenGraphData;
  htmlMeta: {
    title: string;
    description?: string;
  };
}
