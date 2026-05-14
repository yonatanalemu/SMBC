import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AcademicHub from "@/components/AcademicHub";
import PurposeValues from "@/components/PurposeValues";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navigation />
      <Hero />
      <AcademicHub />
      <PurposeValues />
      <Footer />
    </main>
  );
}
