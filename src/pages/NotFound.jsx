import { FiArrowLeft } from 'react-icons/fi';
import { Button, Container, PageHeading, SectionLabel, usePageTitle } from '../components/ui';

export default function NotFound() {
  usePageTitle('Page not found');

  return (
    <Container>
      <section className="py-16 text-center md:py-24">
        <SectionLabel className="reveal justify-center">Error 404</SectionLabel>
        <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
          This page went to press without us.
        </PageHeading>
        <p className="reveal mx-auto mt-4 max-w-md text-[15px] text-ink-soft" style={{ '--d': 2 }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="reveal mt-8" style={{ '--d': 3 }}>
          <Button to="/">
            <FiArrowLeft /> Back to Home
          </Button>
        </div>
      </section>
    </Container>
  );
}
