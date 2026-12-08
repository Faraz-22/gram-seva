/**
 * Landing page — Jan Awaaz Bihar
 *
 * Assembles all sections in the order defined in Phase 1:
 * 1. Navbar (sticky, in layout via component)
 * 2. Hero
 * 3. How it works (4 steps)
 * 4. Sector grid (14 categories)
 * 5. Live stats
 * 6. Complaint form (inline)
 * 7. Government schemes & portals
 * 8. Recently resolved issues
 * 9. FAQ
 * 10. Help strip
 * 11. Footer
 */

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import SectorGrid from '@/components/SectorGrid';
import LiveStats from '@/components/LiveStats';
import ComplaintFormSection from '@/components/ComplaintFormSection';
import TrackComplaintSection from '@/components/TrackComplaintSection';
import SchemesPortals from '@/components/SchemesPortals';
import ResolvedIssues from '@/components/ResolvedIssues';
import NoticesSection from '@/components/NoticesSection';
import FAQ from '@/components/FAQ';
import HelpStrip from '@/components/HelpStrip';
import Footer from '@/components/Footer';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <HowItWorks />
        <SectorGrid />
        <LiveStats />
        <ComplaintFormSection />
        <TrackComplaintSection />
        <SchemesPortals />
        <ResolvedIssues />
        <NoticesSection />
        <FAQ />
        <HelpStrip />
      </main>
      <Footer />
    </>
  );
}

