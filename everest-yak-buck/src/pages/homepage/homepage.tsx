import Hero2 from "@/components/ui/hero2";
import HomepageOptions from "../../components/ui/homepageOptions";
import Journey from "../../components/ui/journey";
import Testimonials from "../../components/ui/testimonials";
import BestItems from "@/components/ui/best-items";

const Homepage = () => {
  return (
    <>
    <div className="">
    
      <Hero2 />
      <Journey />
      <BestItems />
      <HomepageOptions />
      <Testimonials />
    </div>

    </>
  );
};

export default Homepage;
