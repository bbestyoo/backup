const Hero = () => {
  return (
    <>
      <div className="mt-0  sm:h-[90dvh] ">
        <div className="w-full  relative">
          <img
            className="w-full absolute top-0 object-cover h-[70vh] sm:h-[90vh]"
            src="./homepage/homepage-background.png"
            alt="homepage-img"
          />
          <div className="absolute h-full w-full bg-green-800 opacity-30 z-10 top-0 left-0"></div>
          <div className="w-full bg-transparent h-[70vh] md:h-[90dvh] flex flex-col justify-center  items-center  relative z-10">
            <div className="w-[80vw] md:w-7/10 px-2 -translate-y-20 md:-translate-y-10 mx-auto  ">
              <h2 className="py-2 text-2xl sm:text-3xl md:text-4xl text-center text-white tracking-widest">
                Rare beans. Bold flavors. Pure adventure.
              </h2>
              <p className="text-sm whitespanowr w-full  mx-auto text-center text-green-100 pt-2 px-10 ">
                The mountains may challenge you, but we’re here to comfort
                you—with rich coffee, soulful flavors, and a warm .
              </p>
            </div>
           

            <div className="absolute -bottom-[15%] sm:-bottom-[30%] lg:-bottom-[50%] xl:-bottom-[70%] -translate-y-[50%] left-[50%] -translate-x-1/2 z-20">
              <img
                className="  max-w-[70vw] sm:max-w-[50vw] relative "
                src="./homepage/hero-yakbuck-cup.svg"
                alt="yackbuck-cup"
              />
            </div>

            <div className="absolute -bottom-[1px] z-10">
              <img src="./homepage/hero-vector.svg" alt="hero-vector" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
