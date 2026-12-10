import { useEffect, useState } from 'react';

interface Post {
  title: string;
  description: string;
  url: string;
  date_published: string;
  tags: string[];
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function plainText(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export default function BlogList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      const feedUrl = encodeURIComponent('https://medium.com/feed/@agimaulana');

      // Try multiple free CORS-friendly RSS-to-JSON endpoints (no account needed)
      const sources: Array<{
        url: string;
        parse: (data: unknown) => Post[];
      }> = [
        {
          url: `https://api.rss2json.com/v1/api.json?rss_url=${feedUrl}`,
          parse: (data: unknown) => {
            const json = data as Record<string, unknown>;
            if (json.status !== 'ok') throw new Error(json.message as string);
            return (json.items as Array<Record<string, unknown>>).map((item) => ({
              title: item.title as string,
              description: item.description as string,
              url: item.link as string,
              date_published: item.pubDate as string,
              tags: (item.categories as string[]) || [],
            }));
          },
        },
        {
          url: `https://api.allorigins.win/raw?url=https%3A%2F%2Fmedium.com%2Ffeed%2F%40agimaulana`,
          parse: (data: unknown) => {
            const text = data as string;
            const parser = new DOMParser();
            const xml = parser.parseFromString(text, 'text/xml');
            const items = xml.querySelectorAll('item');
            return Array.from(items).map((item) => ({
              title: item.querySelector('title')?.textContent || '',
              description: item.querySelector('description')?.textContent || '',
              url: item.querySelector('link')?.textContent || '',
              date_published: item.querySelector('pubDate')?.textContent || '',
              tags: Array.from(item.querySelectorAll('category')).map((c) => c.textContent || ''),
            }));
          },
        },
      ];

      let lastError: Error | unknown;

      for (const source of sources) {
        try {
          const res = await fetch(source.url);
          if (!res.ok) continue;

          const contentType = res.headers.get('content-type') || '';
          const parsed: unknown = contentType.includes('json') ? await res.json() : await res.text();

          setPosts(source.parse(parsed).slice(0, 8));
          setLoading(false);
          return;
        } catch (e) {
          lastError = e;
          console.warn('Source failed:', source.url, e);
        }
      }

      console.error('All sources failed:', lastError);
      setError('Failed to load posts');
      setLoading(false);
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div aria-busy="true">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ padding: '18px 0', borderBottom: '1px solid var(--rule)' }}>
            <div style={{ height: 10, width: 92, background: 'var(--panel)', borderRadius: 1 }} />
            <div style={{ height: 16, width: '68%', background: 'var(--panel)', marginTop: 12, borderRadius: 1 }} />
            <div style={{ height: 10, width: '92%', background: 'var(--panel)', marginTop: 10, borderRadius: 1 }} />
          </div>
        ))}
        <p className="sr-only">Loading posts from Medium</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ border: '1px solid var(--ink)', background: 'var(--paper-raised)', padding: '20px 22px' }}>
        <p style={{ fontWeight: 700 }}>The feed did not answer.</p>
        <p style={{ color: 'var(--ink-2)', fontSize: 14.5, marginTop: 4 }}>
          Medium's RSS endpoint may be temporarily unavailable. Retry, or read everything on Medium.
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button onClick={() => window.location.reload()} className="btn">Retry</button>
          <a href="https://medium.com/@agimaulana" target="_blank" rel="noopener" className="btn btn-secondary">
            Open Medium
          </a>
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div style={{ border: '1px solid var(--rule)', padding: '20px 22px' }}>
        <p style={{ fontWeight: 700 }}>No posts recorded yet.</p>
        <p style={{ color: 'var(--ink-2)', fontSize: 14.5, marginTop: 4 }}>
          New writing appears here. Until then,{' '}
          <a href="https://medium.com/@agimaulana" target="_blank" rel="noopener" className="link">
            the Medium archive
          </a>{' '}
          has everything.
        </p>
      </div>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <article
          key={post.url}
          style={{ padding: '20px 0', borderBottom: '1px solid var(--rule)' }}
        >
          <div style={{ display: 'flex', gap: 14, alignItems: 'baseline', flexWrap: 'wrap' }}>
            <time
              dateTime={post.date_published}
              className="label"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {formatDate(post.date_published)}
            </time>
            {post.tags?.length > 0 && (
              <span className="note" style={{ fontSize: 13 }}>
                {post.tags.slice(0, 3).join(' · ')}
              </span>
            )}
          </div>

          <h2 style={{ marginTop: 8, fontSize: '1.22rem', lineHeight: 1.15 }}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener"
              style={{ textDecoration: 'none', color: 'var(--ink)' }}
            >
              {post.title}
            </a>
          </h2>

          <p style={{ color: 'var(--ink-2)', fontSize: 15, marginTop: 8, maxWidth: '58ch' }}>
            {plainText(post.description).slice(0, 220)}
            {plainText(post.description).length > 220 ? '…' : ''}
          </p>

          <a
            href={post.url}
            target="_blank"
            rel="noopener"
            className="link"
            style={{ display: 'inline-block', marginTop: 10, fontSize: 13.5 }}
          >
            Read on Medium
          </a>
        </article>
      ))}
    </div>
  );
}
