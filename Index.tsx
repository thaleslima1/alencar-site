import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import DoresSection from "@/components/DoresSection";
import Divider from "@/components/Divider";
import SobreSection from "@/components/SobreSection";
import FundadoraSection from "@/components/FundadoraSection";
import ServicosSection from "@/components/ServicosSection";
import BeneficiosSection from "@/components/BeneficiosSection";
import ProcessoSection from "@/components/ProcessoSection";
import ProvaSection from "@/components/ProvaSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import LocationBanner from "@/components/LocationBanner";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <>
      <WhatsAppFloat />
      <SiteHeader />
      <HeroSection />
      <DoresSection />
      <Divider />
      <SobreSection />
      <FundadoraSection />
      <Divider />
      <ServicosSection />
      <BeneficiosSection />
      <ProcessoSection />
      <Divider />
      <ProvaSection />
      <FaqSection />
      <CtaSection />
      <LocationBanner />
      <SiteFooter />
    </>
  );
};

export default Index;
