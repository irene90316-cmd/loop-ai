import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SmartStartSection } from "@/components/SmartStartSection";

export default function HomePage() {
  return (
    <main className="bg-white text-black">
      {/* Top navigation */}
      <Header />

      {/* First screen: Hero section with couple visual + tagline */}
      <HeroSection />

      {/* Second screen: SmartStart section with solo chat preview */}
      <SmartStartSection />
    </main>
  );
}
