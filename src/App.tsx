import { BrandHeader } from './components/BrandHeader.tsx';
import { BusinessInformation } from './components/BusinessInformation.tsx';
import { ContactActions } from './components/ContactActions.tsx';
import { Footer } from './components/Footer.tsx';
import { ProfileSection } from './components/ProfileSection.tsx';
import { SocialLinks } from './components/SocialLinks.tsx';

export default function App() {
  return (
    <div className="min-h-dvh sm:px-6 sm:py-12">
      <main className="mx-auto w-full max-w-md overflow-hidden bg-escale-mist sm:rounded-[28px] sm:border sm:border-escale-line sm:shadow-[0_24px_60px_-30px_rgba(6,61,39,0.35)]">
        <BrandHeader />
        <ProfileSection />
        <ContactActions />
        <BusinessInformation />
        <SocialLinks />
        <Footer />
      </main>
    </div>
  );
}
