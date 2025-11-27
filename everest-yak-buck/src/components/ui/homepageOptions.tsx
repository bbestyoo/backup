import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextGenerateEffect } from "./text-generate-effect";

gsap.registerPlugin(ScrollTrigger)

const HomepageOptions = () => {


  const words = `Born from the simple joy of sharing good coffee and meaningful moments, Yak Buck Café embodies the essence of comfort and
  connection. Every cup we serve tells a story—of passion, adventure,
  and the spirit of the mountains`

  return (
    <>
      {/* <div  className="relative  h-full ">
          
        <div className="h-[80vh] sm:h-screen bg-bg z-30 relative " >
        <img 
          className=" absolute w-full -top-[19vw]   -z-10"
            src="./homepage/coffee-options/green-mountain.svg"
            alt="coffee-options"
          />
        <div className="w-9/10 mx-auto items-center grid grid-cols-1 sm:grid-cols-2 z-20 overflow-hidden">
          <div className="sm:mb-0 mb-10 mt-12 sm:mt-26 text-center sm:text-left">
            <div className="">

            <Heading
              firstHeading="Brewed"
              secondHeading="For You"
              firstTextSize="text-4xl"
              secondTextSize="text-5xl"
              textcolor="true"
            />
            <div className="w-6/7  mx-auto sm:mx-0">
                  <div >
                    <OptionsCard
                      optionsCardHeading={optionsData[0].optionsCardHeading}
                      optionsCardParagraph={optionsData[0].optionsCardParagraph}
                    />
                  </div>
            </div>
            <div className="w-fit  sm:mx-0 mx-auto"> 

            <Button  bgColor="bg-green-400"
                  buttonText="See All"
                  hoverColor="hover:bg-green-500" />
            </div>
                  
          </div>
          </div>
          <div className="cols-span-1  relative z-20">
          <div   className="absolute  top-[5%] right-10 z-10">
          <img  
            className="w-[70vw]"
            src="./homepage/options-coffee-beans.svg"
            alt="coffee-beans"
          />
        </div>
          <img
            className="w-[50vw] mx-auto  sm:ml-20 z-20 relative "
            src="./homepage/options-coffee-cup.svg"
            alt="yakbuck-cup"
            />
            </div>
        </div>
        </div>
        </div> */}
                {/* <div className=" bg-[#084525]">
                  <AnimatedSection />
                </div>
     */}

      <div  className="w-full h-[80vh] md:h-screen">
        <div className="relative">
        <video
          autoPlay
          loop
          muted
          className="w-full object-cover h-[80vh] md:h-screen"
          src="./homepage/homepage-video.mp4"
        />
        <div className="w-full h-[80vh] md:h-screen z-10 absolute inset-0 bg-bg opacity-40 flex justify-center items-center">
        </div>
        <div className="w-full h-[80vh] md:h-screen absolute top-0 flex justify-center items-center">
        <p className="w-9/11 md:w-7/11 px-1 relative z-20 font-semibold text-white text-center h-[130px] "> 
        <TextGenerateEffect duration={0.01} filter={false} words={words} />
          </p>
        </div>
        </div>
      </div>
    </>
  );
};

export default HomepageOptions;
