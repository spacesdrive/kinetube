import { lazy, Suspense } from 'react';

import { Hero, HERO_DESCRIPTION } from '@/components/home/Hero';
import { usePageMeta } from '@/lib/seo';

// everything below the hero loads after it, so the first screen paints from the smallest bundle
const HomeBelow = lazy(() => import('./HomeBelow'));

export default function Home() {
  usePageMeta({ title: 'kinetube', description: HERO_DESCRIPTION, path: '/' });
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="min-h-[100svh]" />}>
        <HomeBelow />
      </Suspense>
    </>
  );
}
