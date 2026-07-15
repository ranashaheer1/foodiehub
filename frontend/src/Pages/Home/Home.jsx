import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../../components/Hero/Hero";
import AboutSection from "../../components/AboutSection/AboutSection";
import Categories from "../../components/Categories/Categories";
import PopularMenu from "../../components/PopularMenu/PopularMenu";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import SpecialOffer from "../../components/SpecialOffer/SpecialOffer";
import Testimonials from "../../components/Testimonials/Testimonials";
import ContactSection from "../../components/ContactSection/ContactSection";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <AboutSection />
      <Categories />
      <PopularMenu />
      <WhyChooseUs />
      <SpecialOffer />
      <Testimonials />
      <ContactSection />
    </>
  );
}

export default Home;