import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import PlansSection from "../components/PlansSection";
import FAQSection from "../components/FAQSection";
import NewsSection from "../components/NewsSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroBanner />
        <PlansSection />
        <NewsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
