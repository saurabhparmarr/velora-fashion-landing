import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import FeaturedProducts from "./components/FeaturedProducts";
import Collections from "./components/Collections";
import BrandStory from "./components/BrandStory";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#171717] text-white">
      <Navbar />
      <main className="w-full bg-[#171717]">
        <Hero />
        <Marquee />
        <FeaturedProducts />
        <Collections />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}