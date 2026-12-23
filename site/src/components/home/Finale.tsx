import { Button } from '@/components/Button';
import { Reveal } from '@/components/sections/primitives';
import { CollectionPanes } from '@/components/mockups/app/features';
import { AppFrame } from '@/components/mockups/app/AppFrame';
import { DOWNLOAD_URL, GITHUB_URL } from '@/lib/links';

// peec's closing band: the page turns dark, a heading and two buttons on the left, the app in its dark theme on the right
export function Finale() {
  return (
    <section aria-labelledby="finale-heading" className="band bg-band text-on-band">
      <div className="px-3 md:px-6">
        <div className="mx-auto grid max-w-[1248px] border-x border-band-line md:grid-cols-2">
          <Reveal className="px-5 pt-24 pb-16 md:px-6 md:pt-[120px] md:pb-[160px]">
            <h2 id="finale-heading" className="font-heading text-[32px] leading-[36px] font-medium tracking-[-0.96px] md:text-[48px] md:leading-[55.2px] md:tracking-[-1.44px]">Keep the videos<br />you care about</h2>
            <p className="mt-5 max-w-[400px] text-body text-on-band-muted">Free and open source for Windows, with builds for macOS and Linux that are not tested yet.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <Button href={DOWNLOAD_URL} variant="band-primary" size="lg">Download for Windows</Button>
              <Button href={GITHUB_URL} variant="band-secondary" size="lg">View on GitHub</Button>
            </div>
          </Reveal>
          <div className="relative h-[420px] overflow-hidden border-band-line md:h-auto md:min-h-[600px] md:border-l">
            <div role="img" aria-label="kinetube in its dark theme: the Videos tab of NASA's channel with four videos picked for a bulk download." className="dark-scope absolute top-10 left-6 h-[640px] w-[1180px] md:top-[120px]">
              <div aria-hidden="true" className="size-full">
                <AppFrame page="youtube" crumbs={['YouTube', 'NASA']}>
                  <div className="h-full bg-app p-4"><CollectionPanes /></div>
                </AppFrame>
              </div>
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-band to-transparent" />
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/4 bg-linear-to-l from-band to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
