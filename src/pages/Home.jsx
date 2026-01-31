import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import JoinTheMovement from "../components/sections/JoinTheMovement";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <div className="min-h-screen w-full bg-white">
      <Navbar />
      <HeroSection />

      <JoinTheMovement />

      <Footer />
    </div>
  );
}

export default Home;
