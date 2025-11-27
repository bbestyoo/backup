import { useState } from "react";
import MenuCardItem from "./menuCardItem";
import {  MenuCards, MenuOptions } from "@/types/react-slick";

const MenuCard = (props: MenuOptions) => {
  const [selected, setSelected] = useState(props.menuCards[0].coffeeType);
  console.log("Asd", selected);
  return (
    <>
      <div className="overflow-hidden py-2 sm:py-5 md:py-10">
        <div>
        <div className="relative text-center mb-0 sm:mb-12">
        {/* Background image container */}
        {/* Masked text */}
        <h1 className="relative text-3xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-contain h-full bg-center "
            style={{ 
              backgroundImage: 'url(/menu/beans.png)',
              WebkitTextFillColor: 'transparent',
              height:'80px'
            }}
        >
          {props.firstHeading}
        </h1>
        {/* <p>{props.paragraph}</p> */}
      </div>
        </div>

        <div className="mb-10 flex items-center lg:gap-5 gap-10  flex-wrap px-6 xl:px-0 justify-center lg:justify-between xl:justify-center h-full  ">
          {props.menuCards.map((k: MenuCards, index: number) => (
            <div key={index} className="group w-[40vw] sm:w-[33vw] lg:w-[30vw]  xl:w-[23vw] relative z-20 ">  
              <MenuCardItem
                coffeeType={k.coffeeType}
                coffeeImg={k.coffeeImg}
                coffeeDesc={k.coffeeDesc}
                price={k.price}
                selected={selected === k.coffeeType}
          setSelected={setSelected}
          text={k.coffeeType}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default MenuCard;
