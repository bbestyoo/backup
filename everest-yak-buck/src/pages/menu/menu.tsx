import SharedHero from "../../components/shared/shared-hero/sharedHero";
import MenuOptions from "../../components/ui/menu/menuOptions";

const Menu = () => {
  return (
    <>
      <SharedHero
        heading="Beverages & Bites"
        paragraph="Discover our products and coffee that helps you get refreshed"
        heroImg="./menu/menu-hero-img.svg"
      />
      <MenuOptions />
    </>
  );
};

export default Menu;
