import { Button } from '@/components/Button';
import { usePageMeta } from '@/lib/seo';

export default function NotFound() {
  usePageMeta({ title: 'Page not found', description: 'This page is not on the kinetube site.', path: '/404' });
  return (
    <section aria-labelledby="not-found-heading" className="px-3 md:px-6">
      <div className="mx-auto flex max-w-[1248px] flex-col items-start border-x border-guide px-5 pt-24 pb-32 md:items-center md:px-6 md:pt-[160px] md:pb-[200px] md:text-center">
        <p className="text-title text-ink-muted">Error 404</p>
        <h1 id="not-found-heading" className="mt-3 text-hero text-ink">This page is not here.</h1>
        <p className="mt-5 max-w-[552px] text-body text-ink-muted">The link may be old, or the address may have a typo. Start from the home page, or look in the docs.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button href="/docs" variant="secondary" size="lg">Open the docs</Button>
          <Button href="/" size="lg">Go to the home page</Button>
        </div>
      </div>
    </section>
  );
}
