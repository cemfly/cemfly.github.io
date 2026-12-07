import Link from 'next/link';
import { formatDate } from '@/lib/content';
import { t } from '@/lib/i18n';

export function PageHeader({ title, children }) {
  return (
    <header className="mb-8">
      <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[40px]">{title}</h1>
      {children && <p className="mt-3 text-[17px] leading-relaxed text-body">{children}</p>}
    </header>
  );
}

// A plain card that keeps long text readable over the map.
export function Sheet({ children, className = '' }) {
  return <div className={`card rounded-[28px] p-6 md:p-8 ${className}`}>{children}</div>;
}

export function Markdown({ html, className = '' }) {
  return <div className={`md ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

// Shown while a section has no content yet. Disappears on its own once there is some.
export function EmptyState({ lang, icon: Icon, title, children }) {
  return (
    <Sheet className="flex flex-col items-center py-12 text-center md:py-14">
      <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--pill)] px-3 py-1 text-[12px] font-medium text-body shadow-[inset_0_1px_0_var(--glass-hi),var(--pill-shadow)]">
        <span className="relative flex size-2">
          <span className="absolute inset-0 rounded-full bg-[#ff9f0a] opacity-70 motion-safe:animate-ping" />
          <span className="relative size-2 rounded-full bg-[#ff9f0a]" />
        </span>
        {t(lang, 'inProgress')}
      </span>
      {Icon && <Icon className="size-10 text-faint" strokeWidth={1.4} />}
      <p className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-ink">{title}</p>
      {children && <p className="mt-1.5 max-w-sm text-[15px] leading-[22px] text-faint">{children}</p>}
    </Sheet>
  );
}

export function PostList({ lang, posts, base }) {
  return (
    <Sheet className="px-2 py-2 md:px-3 md:py-3">
      <ul className="divide-y divide-line">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`${base}${post.slug}/`} className="group block rounded-2xl px-4 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-link">
                  {post.title}
                </span>
                {post.date && <time className="shrink-0 text-[13px] text-faint">{formatDate(post.date, lang)}</time>}
              </div>
              {post.description && <p className="mt-1 text-[15px] leading-[22px] text-body">{post.description}</p>}
            </Link>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

export function PostView({ lang, post, backHref, backLabel }) {
  return (
    <article>
      <Link href={backHref} className="text-[15px] text-faint transition-colors hover:text-ink">
        ← {backLabel}
      </Link>
      <h1 className="mt-4 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink md:text-[38px]">
        {post.title}
      </h1>
      {post.date && <time className="mt-2 block text-[14px] text-faint">{formatDate(post.date, lang)}</time>}
      <Sheet className="mt-8">
        <Markdown html={post.html} />
      </Sheet>
    </article>
  );
}
