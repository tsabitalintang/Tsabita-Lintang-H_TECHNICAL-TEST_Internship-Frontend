import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import AboutSection2 from "./components/AboutSection2";
import Values from "./components/Values";
import ServicePCI from "./components/ServicePIC";
import CompanyWeKeep from "./components/CompanyWeKeep";
import ServiceSection from "./components/ServiceSection";
import StepsToSuccess from "./components/StepsToSucces";
import Testimonials from "./components/Testimonials";
import Connect from "./components/Connect";
import Footer from "./components/Footer";


export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <AboutSection2 />
      <Values />
      <ServicePCI />
      <CompanyWeKeep />
      <ServiceSection />
      <StepsToSuccess />
      <Testimonials />
      <Connect />
      <Footer />

    </>
  );
}
