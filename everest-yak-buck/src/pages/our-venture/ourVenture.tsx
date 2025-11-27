import SharedHero from "../../components/shared/shared-hero/sharedHero";
import Ventures from "../../components/ui/our-ventures-ui/ventures";

const Ourventure = () => {
  return (
    <>
      <SharedHero
        heading="Our Ventures"
        paragraph="Beyond coffee, our related ventures, Yak Donuts and Everest Yak, celebrate local flavors and culture, offering delicious treats and authentic Himalayan experiences."
        heroImg="./our-venture/our-venture-hero-img.svg"
      />
      <Ventures />
    </>
  );
};

export default Ourventure;
