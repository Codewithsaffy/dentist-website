import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import OurProgress from "@/components/OurProgress";
import WhyUs from "@/components/WhyUs";
import Team from "@/components/Team";
import SmileGallery from "@/components/SmileGallery";
import Testimonials from "@/components/Testimonials";
import Faqs from "@/components/Faqs";
import ReserveNow from "@/components/ReserveNow";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";
import { MotionProvider } from "@/components/Motion";

export default function Home() {
  return (
    <MotionProvider>
      <main className="flex min-h-screen flex-col">
        <Header />
        <Hero />
        <About />
        <Services />
        <OurProgress />
        <WhyUs />
        <Team />
        <ReserveNow />
        <SmileGallery />
        <Testimonials />
        <Faqs />
        <Blog />
        <Footer />
      </main>
    </MotionProvider>
  );
}
