import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import FeaturedProducts from "./components/FeaturedProducts";
import Collections from "./components/Collections";
import BrandStory from "./components/BrandStory";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="relative z-10 overflow-x-hidden bg-[#f5f3ef] text-[#171717]">
      <Navbar />
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <Collections />
      <BrandStory />
      <Newsletter />
      <Footer />
    </main>
  );
}

export default App;