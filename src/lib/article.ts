import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { toString } from 'mdast-util-to-string';
import GithubSlugger from 'github-slugger';

const parser = unified().use(remarkParse).use(remarkGfm);

export function articleDetails(content: string) {
  const tree = parser.parse(content);
  const slugger = new GithubSlugger();
  const headings = tree.children.filter(node => node.type === 'heading').map(node => {
    const title = toString(node);
    return { title, id: slugger.slug(title), depth: node.type === 'heading' ? node.depth : 2 };
  });
  // Count readable text and code, not Markdown punctuation, link destinations or raw HTML.
  const text = tree.children.filter(node => node.type !== 'html' && node.type !== 'definition').map(node => node.type === 'code' ? node.value : toString(node)).join(' ');
  const words = text.match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return { minutes: Math.max(1, Math.ceil(words / 200)), words, headings };
}

export function safeProjectLinks(project: { url: string | null; repo: string | null }) {
  const safe = (value: string | null) => {
    if (!value) return null;
    try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; }
  };
  const repository = project.repo?.trim();
  return {
    live: safe(project.url),
    repository: repository ? safe(repository.startsWith('https://') ? repository : `https://github.com/mrfr8nk/${repository.split('/').map(encodeURIComponent).join('/')}`) : null,
  };
}