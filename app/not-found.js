import Link from 'next/link';

export const metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <div className="flex flex-col items-center py-20 text-center md:py-24">
      <p className="text-[104px] font-semibold leading-none tracking-[-0.05em] text-ink md:text-[136px]">404</p>
      <p className="mt-6 text-[17px]">This page isn&apos;t on the map.</p>
      <Link href="/" className="btn-primary mt-8">
        Back home
      </Link>
    </div>
  );
}
