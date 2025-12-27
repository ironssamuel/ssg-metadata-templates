import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import MetadataHead from '../components/MetadataHead';
import type { DublinCoreMetadata } from '../lib/types';

interface HomeProps {
  frontmatter: DublinCoreMetadata;
  content: string;
}

export default function Home({ frontmatter, content }: HomeProps) {
  return (
    <>
      <MetadataHead frontmatter={frontmatter} />
      
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <article>
          <header style={{ marginBottom: '2rem' }}>
            <h1>{frontmatter.title}</h1>
            {frontmatter.description && (
              <p style={{ fontSize: '1.2rem', color: '#666' }}>
                {frontmatter.description}
              </p>
            )}
            <div style={{ 
              fontSize: '0.9rem', 
              color: '#888',
              marginTop: '1rem',
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              {frontmatter.creator && (
                <span>By {frontmatter.creator}</span>
              )}
              {frontmatter.date && (
                <span>Published: {new Date(frontmatter.date).toLocaleDateString()}</span>
              )}
              {frontmatter.subject && (
                <span>
                  Tags: {frontmatter.subject.split(',').map(tag => tag.trim()).join(', ')}
                </span>
              )}
            </div>
          </header>

          <div 
            dangerouslySetInnerHTML={{ __html: content }}
            style={{ 
              lineHeight: '1.7',
              fontSize: '1.1rem'
            }}
          />

          {frontmatter.contributor && (
            <footer style={{ 
              marginTop: '3rem', 
              paddingTop: '1rem', 
              borderTop: '1px solid #eee',
              color: '#666',
              fontSize: '0.9rem'
            }}>
              Contributors: {frontmatter.contributor}
            </footer>
          )}
        </article>

        <aside style={{ 
          marginTop: '3rem', 
          padding: '1.5rem', 
          backgroundColor: '#f5f5f5',
          borderRadius: '8px'
        }}>
          <h2 style={{ marginTop: 0 }}>View Page Metadata</h2>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>
            Open your browser's developer tools and inspect the page source to see:
          </p>
          <ul style={{ fontSize: '0.9rem', color: '#666' }}>
            <li>Schema.org JSON-LD in the &lt;head&gt;</li>
            <li>OpenGraph meta tags for social sharing</li>
            <li>Standard HTML meta tags for SEO</li>
          </ul>
        </aside>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'content', 'getting-started.md');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  // Simple markdown to HTML conversion (in production, use a proper parser like remark)
  const htmlContent = content
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/```([^`]+)```/gim, '<pre><code>$1</code></pre>')
    .replace(/\n\n/gim, '</p><p>')
    .replace(/^(.+)$/gim, '<p>$1</p>')
    .replace(/<p><h/gim, '<h')
    .replace(/<\/h([1-6])><\/p>/gim, '</h$1>')
    .replace(/<p><pre>/gim, '<pre>')
    .replace(/<\/pre><\/p>/gim, '</pre>')
    .replace(/<p><\/p>/gim, '');

  return {
    props: {
      frontmatter: data as DublinCoreMetadata,
      content: htmlContent,
    },
  };
}
