import { MenuOptionsData } from "@/db/mockData";
import MenuCard from "../../shared/menu-card/menuCard";

const MenuOptions = () => {

  return (
    <>
      <div className="py-10 text-black relative z-10 mb-10">
        <div className=" flex gap-4">
          <div className="w-[99vw] mx-auto">
            {MenuOptionsData.map((key, index) => (
              <div key={index}>
                  <MenuCard
                    firstHeading={key.heading}
                    paragraph={key.paragraph}
                    menuCards={key.menuCards}
                  />
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuOptions;
