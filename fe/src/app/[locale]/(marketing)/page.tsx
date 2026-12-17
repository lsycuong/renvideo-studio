// app/(marketing)/page.tsx
import Header from "@/components/layout/marketing/header";
import Hero from "@/app/[locale]/(marketing)/components/home/hero";
import Features from "@/app/[locale]/(marketing)/components/home/features";
import Demo from "@/app/[locale]/(marketing)/components/home/demo";
import UseCases from "@/app/[locale]/(marketing)/components/home/useCases";
import Footer from "@/components/layout/marketing/footer";
import Gallery from "@/app/[locale]/(marketing)/components/home/gallery";
import Promo from "./components/home/promo";
import TrustedBy from "./components/home/TrustedBy";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <Header />
      <Hero />
      <TrustedBy />
      <Features />
      <Demo />
      <Gallery />
      <UseCases />
      <Promo />
      <Footer />
    </main>
  );
}
