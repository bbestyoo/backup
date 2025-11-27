import Button from "../../shared/button/button";

const FindUs = () => {
  return (
    <>
      <div className="relative">
        <div className="w-full h-[500px] text-white mb-2 bg-[#084525]">
          <div className="w-full absolute z-10 top-2 flex gap-[40em] items-center">
            <div>
              <img
                src="./about-us/our-story-coffee-beans.svg"
                alt="coffee-beans"
              />
            </div>
            <div className="">
              <img
                src="./about-us/our-story-sack-of-coffee.svg"
                alt="coffee-beans"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 z-10 flex items-center justify-center text-center">
          <div className="flex flex-col items-center">
            <h2 className="text-3xl text-white">Be part of the Yak Buck family.</h2>
            <p className="my-4 text-green-200">
              Experience the perfect blend of coffee and mountain hospitality
            </p>
            <Button
             bgColor="bg-green-400"
             buttonText="Find Us"
             hoverColor="hover:bg-green-500"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default FindUs;
