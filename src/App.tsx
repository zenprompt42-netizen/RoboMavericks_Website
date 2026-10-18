import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Donation from '@/components/Donation';
import AboutFTC from '@/components/AboutFTC';
import WhyMavericks from '@/components/WhyMavericks';
import SkillsMarquee from '@/components/SkillsMarquee';
import Team from '@/components/Team';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-deep-navy-950">
      <Navbar />
      <main>
        <Hero />
        <AboutFTC />
        <WhyMavericks />
        <SkillsMarquee />
        <Team />
        <Donation />
      </main>
      <Footer />
    </div>
  );
}
