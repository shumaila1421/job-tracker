import Header from "../components/Header";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Footer from "../components/home/Footer";
import Contact from "../components/home/Contact";
import Steps from "../components/home/Steps";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F3F7F2] text-[#353833]">
      <Header />
      <Hero />
      <Features />
      <Steps />
      <Contact />
      <Footer />
    </div>
  );
}
