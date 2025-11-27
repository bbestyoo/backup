import SharedHero from "../../components/shared/shared-hero/sharedHero";
import FindUs from "../../components/ui/about-us-ui/findUs";
import OurStory from "../../components/ui/about-us-ui/ourStory";
import OurTeam from "../../components/ui/about-us-ui/ourTeam";
import OurValues from "../../components/ui/about-us-ui/ourValues";

const AboutUs = () => {
  return (
    <>
      <SharedHero
        heading="Our Story"
        paragraph=" Where passion for Coffee meets Himalayan hospitality"
        heroImg="./about-us/about-us-hero-img.jpeg"
      />
      <OurStory />
      <OurValues />
      <OurTeam />
      <FindUs />
    </>
  );
};

export default AboutUs;
