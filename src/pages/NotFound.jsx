import { FiArrowLeft } from 'react-icons/fi';
import { Button, Container, PageHeading, SlashList, usePageTitle } from '../components/ui';

export default function NotFound() {
  usePageTitle('Page not found');

  return (
    <Container>
      <section className="py-16 md:py-28">
        <SlashList
          items={['4', '0', '4']}
          className="reveal font-display text-[clamp(5rem,17vw,13rem)] leading-none font-bold tracking-[-0.04em]"
        />
        <PageHeading className="reveal mt-8 text-[clamp(1.8rem,3.6vw,2.9rem)]!" style={{ '--d': 1 }}>
          This page doesn&apos;t exist.
        </PageHeading>
        <p className="reveal mt-4 max-w-md text-[17px] text-ink-soft" style={{ '--d': 2 }}>
          The address may be wrong, or the page has been moved.
        </p>
        <div className="reveal mt-8" style={{ '--d': 3 }}>
          <Button to="/">
            <FiArrowLeft aria-hidden="true" /> Back to Home
          </Button>
        </div>
      </section>
    </Container>
  );
}
