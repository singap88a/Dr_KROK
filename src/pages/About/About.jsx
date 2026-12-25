import Heroabout from "../../components/About/Heroabout";
import OurStory from "../../components/About/OurStory";
import Mission_Vision from "../../components/About/Mission_Vision";
import Features from "../../components/Home/Features";
import AboutFeatures from "../../components/About/AboutFeatures";
import Testimonials from "../../components/About/Testimonials";
import SEO from "../../components/SEO/SEO";

export default function About() {
  return (
    <section className="min-h-screen text-text">
      <SEO 
        title="About Us"
        description="Learn about DR-KROK mission, vision, and values empowering medical, dental, and pharmacy students in KROK exam preparation."
        url="/about"
      />
      <div className="">
        <Heroabout
          title="About Us"
          description="Learn about our mission, vision, and the values that drive our platform to empower learners worldwide."
          imageUrl="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg"
        />
        <OurStory />
        <Mission_Vision />
        <Features />
        <AboutFeatures />
        <Testimonials />
       </div>
    </section>
  );
}
