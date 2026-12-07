import site from '@/site.config';
import NotFoundText from '@/components/NotFoundText';

export const metadata = { title: `404 · ${site.name}` };

// One 404 page for every language; the text switches to the visitor's language in the browser.
export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-5 pb-16 text-center">
      <p className="text-[104px] font-semibold leading-none tracking-[-0.05em] text-ink md:text-[136px]">404</p>
      <NotFoundText />
    </main>
  );
}
