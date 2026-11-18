import { Children, isValidElement, useMemo, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MediaImage } from '@/components/media-image';
import { articleDetails } from '@/lib/article';

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied(true); setError(false); window.setTimeout(() => setCopied(false), 2000); }
    catch { setError(true); }
  }
  return <div className="markdown-code"><div className="code-toolbar"><span>{language || 'code'}</span><Button variant="ghost" size="icon" type="button" aria-label={copied ? 'Code copied' : 'Copy code'} title={copied ? 'Code copied' : 'Copy code'} onClick={copy}>{copied ? <Check /> : <Copy />}</Button></div><pre><code>{code}</code></pre>{error && <small role="status">Could not copy. Select the code to copy it.</small>}</div>;
}

export function MarkdownContent({ content }: { content: string }) {
  const details = useMemo(() => articleDetails(content), [content]);
  let headingIndex = 0;
  return <div className="markdown-content"><ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{
    h1: ({ children }) => <h2 id={details.headings[headingIndex++]?.id}>{children}</h2>,
    h2: ({ children }) => <h2 id={details.headings[headingIndex++]?.id}>{children}</h2>,
    h3: ({ children }) => <h3 id={details.headings[headingIndex++]?.id}>{children}</h3>,
    h4: ({ children }) => <h4 id={details.headings[headingIndex++]?.id}>{children}</h4>,
    h5: ({ children }) => <h5 id={details.headings[headingIndex++]?.id}>{children}</h5>,
    h6: ({ children }) => <h6 id={details.headings[headingIndex++]?.id}>{children}</h6>,
    a: ({ href, children }) => <a href={href} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>,
    img: ({ src, alt }) => <MediaImage src={src} alt={alt ?? ''} className="markdown-image" loading="lazy" />,
    table: ({ children }) => <div className="markdown-table"><table>{children}</table></div>,
    pre: ({ children }) => {
      const code = Children.toArray(children).find(child => isValidElement(child));
      if (!isValidElement<{ children?: ReactNode; className?: string }>(code)) return <pre>{children}</pre>;
      return <CodeBlock code={String(code.props.children ?? '').replace(/\n$/, '')} language={code.props.className?.replace('language-', '') ?? ''} />;
    },
    code: ({ children, className }) => <code className={className ?? 'inline-code'}>{children}</code>,
  }}>{content}</ReactMarkdown></div>;
}