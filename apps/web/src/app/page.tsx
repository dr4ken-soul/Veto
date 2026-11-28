import ExtensionProof from '@/components/landing/extension-proof';
import FinalCta from '@/components/landing/final-cta';
import Hero from '@/components/landing/hero';
import Mechanism from '@/components/landing/mechanism';
import RedlineProof from '@/components/landing/redline-proof';
import SiteFooter from '@/components/landing/site-footer';
import SiteNav from '@/components/landing/site-nav';
import Tension from '@/components/landing/tension';
import Trust from '@/components/landing/trust';
import WorkspacePreview from '@/components/landing/workspace-preview';

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--bg-panel)] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="relative z-10">
        <Hero />
        <Tension />
        <Mechanism />
        <WorkspacePreview />
        <ExtensionProof />
        <RedlineProof />
        <Trust />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
