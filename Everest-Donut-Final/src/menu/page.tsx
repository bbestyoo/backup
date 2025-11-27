import React from "react"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SecondMenu from "./menu";

function Menu() {

  const menu = [
    {
      index: 1,
      name: "Everest Chocolate Crunch",
      donut: "/menu/chocolateDonut.png",
      backgroundColor: "#813220",
      textColor: "#813220",
      images: ["/menu/choco1.png", "/menu/choco2.png"],
    },
    {
      index: 2,
      name: "Snowy Coconut Dream",
      donut: "/menu/sweetcocoDonut.png",
      backgroundColor: "#E4DFD8",
      textColor: "#69584A",
      images: ["/menu/snowy1.png", "/menu/snowy2.png"],
    },
    {
      index: 3,
      name: "Strawberry Creamy delight",
      donut: "/menu/strawberryDonut.png",
      backgroundColor: "#A70653",
      textColor: "#A70653",
      images: ["/menu/straw1.png", "/menu/straw2.png"],
    },
  ];

  const settings = {
    dots: false,
    fade: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 1600,
    pauseOnHover: false,
    
    
  };

  const el = menu[0]
  const el2 = menu[1]
  const el3 = menu[2]
  return (
    <div className="overflow-hidden">
      <div className="menu-wrapper mt-32 h-screen">
        <div className="relative  h-full animate-change-background">
        <div className=" absolute z-20 -bottom-[60%]  left-[25%]  h-full w-full ">
        <div className=" h-[100vh] w-[50%] rounded-full  relative animate-spinPause ">
                    <div 
 className="absolute  -left-[20%] top-[50%] -translate-y-[50%] animate-fadeInOut" >
                        <img  className=" "
                      height={250}
                      width={250}
                      src={`${el.donut}`}
                      alt=""/>
                    </div>
                    <div 
 className="absolute right-[10%] -top-[20%] " >
                        <img  className="rotate-[70deg]  animate-fadeInOut2"
                      height={300}
                      width={300}
                      src={`${el2.donut}`}
                      alt=""/>

                    </div>
                    <div 
 className="absolute left-[70%] -translate-x-[50%] -bottom-24 animate-fadeInOut3" >
                        <img  className=" "
                      height={350}
                      width={350}
                      src={`${el3.donut}`}
                      alt=""/>

                    </div>
            </div>
            </div>
          <div className=" slider-container ">
            <Slider  {...settings}>
            <div
                    className={`h-[90vh]  w-[100%] relative z-30 `}
                  >
                    <div className="">
                      <h1
                        style={{color: el.textColor}}
                        className={` font-subtitle mt-[9%]  text-6xl text-center  relative z-20`}
                      >
                        {el.name.split(" ").map((word, index) => (
                          <React.Fragment key={index}>
                            {word} {index === 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h1>
                    </div>
                    <img
                      className=" absolute -left-10
                    top-1/2 -translate-y-1/2"
                      height={400}
                      width={400}
                      src={`${el.images[0]}`}
                      alt=""
                    />
                    <img
                      className=" absolute right-0 top-1/2 -translate-y-1/2"
                      height={300}
                      width={300}
                      src={`${el.images[1]}`}
                      alt=""
                    />
            </div>
            <div
                    style={{ backgroundColor: el2.backgroundColor }}
                    className={`h-[90vh]  w-[100%] relative`}
                  >
                    <div className="">
                      <h1
                        style={{ color: el2.textColor }}
                        className={` font-subtitle  text-6xl text-center mt-[9%] z-20 relative`}
                      >
                        {el2.name.split(" ").map((word, index) => (
                          <React.Fragment key={index}>
                            {word} {index === 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h1>
                    </div>
                    <img
                      className=" absolute -left-10
                    top-[50%] -translate-y-1/2 z-10 "
                      height={250}
                      width={200}
                      src={`${el2.images[0]}`}
                      alt=""
                    />
                    <img
                      className=" absolute -right-[10%] top-1/2 "
                      height={300}
                      width={300}
                      src={`${el2.images[1]}`}
                      alt=""
                    />
            </div>
            <div
                    style={{ backgroundColor: el3.backgroundColor }}
                    className={`h-[90vh]  w-[100%] relative`}
                  >
                    <div className="">
                      <h1
                        style={{ color: el3.textColor }}
                        className={` font-subtitle  text-6xl text-center mt-[9%] relative z-20 w-full`}
                      >
                        {el3.name.split(" ").map((word, index) => (
                          <React.Fragment key={index}>
                            {word} {index === 0 && <br />}
                          </React.Fragment>
                        ))}
                      </h1>
                    </div>
                    <img
                      className=" absolute right-0
                    top-[50%] -translate-y-[50%] z-10"
                      height={150}
                      width={160}
                      src={`${el3.images[0]}`}
                      alt=""
                    />
                    <img
                      className=" absolute -left-20 top-[50%] -translate-y-[50%]"
                      height={500}
                      width={500}
                      src={`${el3.images[1]}`}
                      alt=""
                    />
            </div>
            </Slider>
          </div>
        </div>
        <div className='absolute z-30 -bottom-32 left-0 '>
                                                 <img
                                                   className="w-[100%] h-[80px]"
                                                   height={100}
                                                   width={1000}
                                                   src={"/bottomcurl.png"}
                                                   alt=""
                                                 />
                               </div>
        
      </div>
      <SecondMenu />
    </div>
  );
}

export default Menu;
