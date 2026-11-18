import { describe, expect, it } from 'vitest';
import { articleDetails, safeProjectLinks } from '@/lib/article';

describe('Article reading estimates', () => {
  it('shows at least one minute for a short or empty article', () => {
    expect(articleDetails('').minutes).toBe(1);
    expect(articleDetails('A short story.').minutes).toBe(1);
  });
  it('rounds up using 200 readable words per minute', () => {
    expect(articleDetails(Array(200).fill('word').join(' ')).minutes).toBe(1);
    expect(articleDetails(Array(201).fill('word').join(' ')).minutes).toBe(2);
    expect(articleDetails(Array(601).fill('word').join(' ')).minutes).toBe(4);
  });
  it('ignores destination URLs and raw HTML when counting words', () => {
    expect(articleDetails('[Read this](https://example.com/one/two/three)\n\n<script>bad bad bad</script>').words).toBe(2);
  });
  it('creates distinct anchors for repeated Markdown headings', () => {
    expect(articleDetails('## My **stack**\n\n## My stack').headings.map(h => h.id)).toEqual(['my-stack', 'my-stack-1']);
  });
});

describe('Project original outgoing links', () => {
  it('keeps missing URLs absent, instead of inventing a demo', () => {
    expect(safeProjectLinks({ url: null, repo: null })).toEqual({ live: null, repository: null });
  });
  it('keeps a real live site and resolves a repository name to the owner GitHub', () => {
    expect(safeProjectLinks({ url: 'https://fundoai.synapex.co.zw', repo: 'WA-OTP-BOT' })).toEqual({ live: 'https://fundoai.synapex.co.zw/', repository: 'https://github.com/mrfr8nk/WA-OTP-BOT' });
  });
  it('rejects unsafe live-site protocols', () => {
    expect(safeProjectLinks({ url: 'javascript:alert(1)', repo: null }).live).toBe(null);
  });
});