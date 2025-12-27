import Head from 'next/head';
import type { DublinCoreMetadata } from '../lib/types';
import { dublinCoreToMetadata } from '../lib/metadata';
import { siteConfig } from '../config/site';

interface MetadataHeadProps {
  frontmatter: DublinCoreMetadata;
}

export default function MetadataHead({ frontmatter }: MetadataHeadProps) {
  const { schemaOrg, openGraph, htmlMeta } = dublinCoreToMetadata(
    frontmatter,
    siteConfig
  );

  return (
    <Head>
      {/* HTML Meta Tags */}
      <title>{htmlMeta.title}</title>
      {htmlMeta.description && (
        <meta name="description" content={htmlMeta.description} />
      )}

      {/* OpenGraph Tags */}
      {Object.entries(openGraph).map(([property, content]) => {
        if (Array.isArray(content)) {
          // Handle article:tag which can be multiple
          return content.map((value, index) => (
            <meta key={`${property}-${index}`} property={property} content={value} />
          ));
        }
        return <meta key={property} property={property} content={content} />;
      })}

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaOrg, null, 2),
        }}
      />
    </Head>
  );
}
