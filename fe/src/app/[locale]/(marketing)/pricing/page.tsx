import Header from "@/components/layout/marketing/header";
import Footer from "@/components/layout/marketing/footer";
import PricingContainer from "./components/pricingContainer";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden selection:bg-cyan-500/30">
      <Header />
      <section id="pricing" className="py-24 mt-15 px-4 md:px-8 relative overflow-hidden">
        {/* Background Ambience Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.05),transparent_70%)] pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
        
        <PricingContainer />
      </section>
      <Footer />
    </main>
  );
}
