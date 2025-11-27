const SharedHero = (props: any) => {
  return (
    <>
      <div className="relative inset-0 mt-0 md:mt-20">
        <div className="relative">
          <img
            className="w-full max-h-[65vh] object-cover"
            src={props.heroImg}
            alt="about-us-background"
          />
          <div className="w-full max-h-[65vh] absolute inset-0 flex justify-center items-center z-20">
            <div className="w-[80vw] md:w-7/11 p-4 text-center">
              <h1 className="p-2 md:p-6 text-xl whitespace-nowrap sm:text-3xl md:text-4xl text-white tracking-widest w-full ">{props.heading}</h1>
              <p className="tracking-widest text-[12px] sm:text-lg text-white">{props.paragraph}</p>
            </div>
          </div>

          <div
            className={`w-full h-[65vh] absolute inset-0 bg-black ${
              props.heading === "Our Story" ? "opacity-50" : "opacity-0"
            } z-10 `}
          ></div>
        </div>
      </div>
    </>
  );
};

export default SharedHero;
