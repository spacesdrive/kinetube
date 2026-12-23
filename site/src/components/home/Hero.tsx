import { Button } from '@/components/Button';
import { GitHubIcon } from '@/components/marks';
import { APP_VERSION, DOWNLOAD_URL, GITHUB_URL, LINUX_DOWNLOAD_URL, MAC_ARM_DOWNLOAD_URL, MAC_INTEL_DOWNLOAD_URL } from '@/lib/links';

import { HeroTabs } from './HeroTabs';

export const HERO_DESCRIPTION = 'kinetube is a free desktop app that downloads YouTube and Instagram media and turns it into text with Whisper. It all happens on your own computer.';

const OTHER_LINK = 'text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink';

// the kinetube mark sits between two words of the heading, the way peec sets a small picture inline
function InlineMark() {
  return (
    <span aria-hidden="true" className="relative mx-1 inline-block size-9 translate-y-[0.06em] align-baseline md:mx-1.5 md:size-[58px]">
      <img src="/brand/kinetube-mark-ink-192.png" alt="" width={58} height={58} fetchPriority="high" className="size-full dark:hidden" />
      <img src="/brand/kinetube-mark-white-192.png" alt="" width={58} height={58} className="hidden size-full dark:block" />
    </span>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div className="mx-auto flex max-w-[1296px] flex-col items-start px-6 pt-10 pb-12 md:items-center md:pt-[72px] md:pb-16 md:text-center">
        <h1 id="hero-heading" className="hero-in text-hero text-ink">
          Your videos, saved
          <br />
          and <InlineMark />transcribed.
        </h1>
        <p className="hero-in mt-5 max-w-[552px] font-heading text-base leading-[22.4px] font-[420] tracking-[-0.32px] text-ink-muted [--delay:140ms]">{HERO_DESCRIPTION}</p>
        <div className="hero-in mt-5 flex flex-wrap gap-2 [--delay:200ms] md:justify-center">
          <Button href={GITHUB_URL} variant="secondary" size="lg">
            <GitHubIcon className="size-4" />
            View on GitHub
          </Button>
          <Button href={DOWNLOAD_URL} size="lg">Download for Windows</Button>
        </div>
        <p className="hero-in mt-4 text-ui text-ink-muted [--delay:240ms]">
          Version {APP_VERSION}, free and open source. Also for macOS (<a href={MAC_ARM_DOWNLOAD_URL} className={OTHER_LINK}>Apple Silicon</a>, <a href={MAC_INTEL_DOWNLOAD_URL} className={OTHER_LINK}>Intel</a>) and <a href={LINUX_DOWNLOAD_URL} className={OTHER_LINK}>Linux</a>, not tested yet.
        </p>
      </div>
      <HeroTabs />
    </section>
  );
}
