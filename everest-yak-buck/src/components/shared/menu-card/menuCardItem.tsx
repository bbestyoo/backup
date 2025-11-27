import {  MenuCardsextended } from "@/types/react-slick";
import { motion } from "framer-motion";

const MenuCardItem = ({
  coffeeImg,
  coffeeType,
  // coffeeDesc,
  price,
  selected,
  setSelected,
  text,
}: MenuCardsextended) => {
  console.log("asdasd", selected);
  return (
    <>
      <div className="relative ">
        <div
          onMouseEnter={() => setSelected(text)}
          className={` flex flex-col gap-0 items-center cursor-pointer group  rounded-2xl  relative py-5 pt-8 z-20 ${selected ? "" : "bg-green-50"}`}
        >
           <h4 className={`scale-90 sm:scale-0 w-fit absolute top-3 left-3 px-5 rounded-3xl ${selected ? "text-green-300 border-green-300 border " : "text-green-900 border border-green-900 "} text-lg`}>
              {price}
            </h4>
          <div className={`absolute top-[30%] left-1/2 -translate-x-1/2  ${selected ? "block" : "hidden"}`}><img className="w-[7vw]" src="/homepage/logo-img.svg" alt="" /></div>
          <img className="h-72" src={coffeeImg} alt="menu-card-img" />
          <div className="px-8 text-center flex flex-col gap-2">
            <h2 className={`text-2xl ${selected ? "text-white" : "text-green-900 "} whitespace-nowrap capitalize `}>{coffeeType}</h2>
            {/* <p className={`text-[#616062] ${selected ? "text-green-100" : "text-black "} `}>
              {coffeeDesc}
            </p> */}
             <h4 className={` w-fit  mx-auto px-8 py-2 rounded-3xl ${selected ? "text-green-900 bg-green-300 " : "text-white bg-green-900 "} text-md capitalize`}>
              Get your coffee
            </h4>
           
          </div>
        </div>
        {selected && (
          <motion.span
            layoutId="pill-tab"
            transition={{ type: "spring", duration: 0.5 }}
            className="absolute inset-0 w-[50vw] sm:w-[33vw] xl:w-[23.5vw] xl:h-[73vh] bg-green-900 rounded-xl"
          ></motion.span>
        )}
      </div>
    </>
  );
};

export default MenuCardItem;
