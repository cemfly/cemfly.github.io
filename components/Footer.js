import site, { socials } from '@/site.config';

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-[720px] px-6 md:px-10">
      <div className="flex flex-col gap-4 border-t border-line py-8 text-[13px] text-faint md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 md:hidden">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        {site.credit && (
          <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="italic hover:text-ink">
            {site.credit.label}
          </a>
        )}
      </div>
    </footer>
  );
}
