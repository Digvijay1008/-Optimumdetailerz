import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center pt-[var(--nav-offset)] pb-20">
        <Container className="text-center max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-4">
            Error 404
          </p>
          <h1 className="font-display text-[48px] md:text-[64px] font-bold text-soft-white leading-[1.1] mb-6 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-[16px] md:text-[18px] text-silver font-medium leading-relaxed max-w-lg mx-auto mb-10">
            The page you are looking for does not exist or has been moved. Return to the homepage or explore our services to find what you need.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" href="/">
              Return Home
            </Button>
            <Button variant="secondary" href="/services">
              View Services
            </Button>
          </div>
        </Container>
      </main>
      
      <Footer />
    </div>
  );
}
