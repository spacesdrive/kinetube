import { useRef } from 'react';
import type { ReactNode } from 'react';

import { Hairline, HeaderRow, NotesRow, Stage } from '@/components/sections/primitives';
import { cn } from '@/lib/cn';

import { FEATURES } from './featureList';
import type { Feature } from './featureList';
import { StepNav } from './StepNav';

// the 1248px column between the guide lines
function Frame({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div className="px-3 md:px-6">
      <div className={cn('mx-auto max-w-[1248px] border-x border-guide', className)}>{children}</div>
    </div>
  );
}

function FeatureSection({ feature }: { feature: Feature }) {
  const headingId = `${feature.id}-heading`;
  return (
    <section id={feature.id} data-step={feature.step} aria-labelledby={headingId} className="scroll-mt-24">
      <Hairline />
      <Frame className="pt-20 md:pt-[120px]">
        <HeaderRow id={headingId} title={<>{feature.title[0]}<br />{feature.title[1]}</>} lead={feature.lead} text={feature.text} />
        <div aria-hidden="true" className="h-px bg-guide" />
        <Stage label={feature.label}>
          {/* on a phone the picture keeps its desktop width and runs off the right edge, as on peec */}
          <div className="h-full min-w-[880px] md:min-w-0">
            <feature.Panes />
          </div>
        </Stage>
      </Frame>
      <NotesRow notes={feature.notes} />
      <Frame className="h-16 md:h-24" />
    </section>
  );
}

// the five feature sections in peec's order, with the step nav that follows them down the page
export function Features() {
  const regionRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={regionRef}>
      {FEATURES.map((feature) => <FeatureSection key={feature.id} feature={feature} />)}
      <StepNav regionRef={regionRef} />
    </div>
  );
}
