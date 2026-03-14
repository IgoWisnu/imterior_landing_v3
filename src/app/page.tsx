import HeroSection from '@/components/home/HeroSection';
import AboutSummary from '@/components/home/AboutSummary';
import TopProjects from '@/components/home/TopProjects';
import ServicesSummary from '@/components/home/ServicesSummary';
import ClientsSection from '@/components/home/ClientsSection';
import ConsultantCTA from '@/components/home/ConsultantCTA';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSummary />
      <TopProjects />
      <ServicesSummary />
      <ClientsSection />
      <ConsultantCTA />
    </>
  );
}
