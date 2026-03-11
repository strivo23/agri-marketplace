import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CropCategories from "../components/CropCategories";
import CropList from "../components/CropList";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

function Home() {

  return (
    <>
      <Navbar />
      <HeroSection />
      <CropCategories />
      <CropList />
      <CTASection />
      <Footer />
    </>
  );

}

export default Home;