import Link from 'next/link';

export const metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-[72px] font-semibold leading-none tracking-[-0.04em] text-ink">404</p>
      <p className="mt-4 text-[17px]">This page dissolved in the bath.</p>
      <Link href="/" className="btn-primary mt-8">
        Back home
      </Link>
    </div>
  );
}
