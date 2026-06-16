import Hero from "@/components/Hero";
import Approach from "@/components/Approach";
import Dedicated from "@/components/Dedicated";
import WhyUs from "@/components/WhyUs";
import Work from "@/components/Work";
import Stats from "@/components/Stats";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Hero />
      <Approach />
      <Dedicated />
      <WhyUs />
      <Work />
      <Stats />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
