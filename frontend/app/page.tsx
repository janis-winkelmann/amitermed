import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";
import Hero from "@/components/landing/hero";
import RepeatedCta from "@/components/landing/repeatedcta";
import Reviews from "@/components/landing/reviews";
import ServiceView from "@/components/landing/serviceview";
import SupportedServices from "@/components/landing/supportedServices";

export default function Home() {
  return (
    <div>
      <div className="w-full flex justify-center relative">
        {/* header big shadow */}
        <div className="absolute rounded-full top-[-1500px] h-[2000px] w-full max-w-[1500px] top-gradient-shadow opacity-50 sm:opacity-100 z-20"></div>
      </div>
      <Header />
      <Hero />
      <ServiceView />
      <SupportedServices />
      <Reviews />
      <RepeatedCta />
      <Footer />
    </div>
  );
}
