import Button from "../shared/button/button";

const Journey = () => {
  return (
    <>
      <div className="mx-auto  pt-[20%] bg-bg pb-[20%] h-full">
        <div className="flex flex-col items-center  sm:flex sm:flex-row  justify-center gap-32 relative">
          <div>
            <img
              className= "w-[40vw]  object-cover md:max-w-[30vw] "
              src="./homepage/journey/journey.jpg"
              alt="journey-img"
            />
          </div>
          <div className="w-[70vw]  sm:w-3/9 flex flex-col items-start">
            {/* <Heading
              display="flex"
              firstHeading="Our Journey"
              secondHeading="of Love and Coffee"
              firstTextSize="text-4xl"
              secondTextSize="text-5xl"
              flexColType="flex-col"
            /> */}
            <div className="mb-6">
              <p className="text-6xl text-new text-left font-ursb capitalize ">Our Journey of</p>
              <span className="flex items-center gap-4">
              <p className="text-6xl text-new text-left font-ursb capitalize ">love and </p>
              <p className="text-6xl font-semibold text-button text-left  font-ursb capitalize ">coffee</p>
              </span>
            </div>
            <div className="">
            <p className=" text-gray-700 text-left  text-sm/7 md:text-md">
              Yak Buck isn’t just a café it’s a dream brewed with love, built by
              a husband and wife who share a passion for coffee and the
              mountains. What started as an idea over countless cups of coffee
              became a haven for travelers, trekkers, and dreamers alike.
            </p>
            <p className=" text-gray-700 text-left text-sm/7 md:text-md mt-1 mb-8">
              Nestled in Namche Bazaar, our café is a reflection of warmth,
              togetherness, and the simple joys of life. Every cup we serve
              carries our story—a story of love, adventure, and a deep-rooted
              connection to the Himalayas.
            </p>
            </div>
            <Button
             bgColor="bg-new/90"
             buttonText="Learn More"
             hoverColor="hover:bg-new"
            />
          </div>
          
        </div>
      </div>
    </>
  );
};

export default Journey;
