import { BuiltOn } from '@/components/home/BuiltOn';
import { Facts } from '@/components/home/Facts';
import { Faq } from '@/components/home/Faq';
import { Features } from '@/components/home/Features';
import { FileArc } from '@/components/home/FileArc';
import { Finale } from '@/components/home/Finale';
import { Formats } from '@/components/home/Formats';
import { Guides } from '@/components/home/Guides';
import { Mission } from '@/components/home/Mission';
import { Releases } from '@/components/home/Releases';

// the home page below the hero, in the order of the peec.ai home page
export default function HomeBelow() {
  return (
    <>
      <BuiltOn />
      <Mission />
      <Features />
      <Formats />
      <FileArc />
      <Facts />
      <Releases />
      <Guides />
      <Faq />
      <Finale />
    </>
  );
}
