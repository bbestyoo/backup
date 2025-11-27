import { ReviewData } from "../../db/mockData";
import ReviewCard from "../shared/card/reviewCard";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { HiArrowNarrowRight } from "react-icons/hi";
import { HiArrowNarrowLeft } from "react-icons/hi";
import { ArrowProps } from "@/types/react-slick";


const Testimonials = () => {

  function SampleNextArrow({ onClick }: ArrowProps) {
    
    return <div
            className="hover:bg-green-900 carousel-arrow absolute p-3 md:p-5 right-0 sm:right-[10%] top-[27vw] cursor-pointer rounded-full bg-new text-center text-black z-20 group"
            onClick={onClick}
        >
            <HiArrowNarrowRight  className=" text-white text-sm md:text-xl" />
        </div>
}
  function SamplePrevArrow({ onClick }: ArrowProps) {
    return <div
            className="hover:bg-green-900 carousel-arrow absolute z-20 p-3 md:p-5  left-0 sm:left-[10%] top-[27vw] cursor-pointer rounded-full bg-new text-center text-black group"
            onClick={onClick}
        >
            <HiArrowNarrowLeft  className=" text-white text-sm md:text-xl" />
        </div>
  }

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    // fade: true,
    slidesToScroll: 1,
    waitForAnimate: false,
    speed: 1000,
    slidesToShow: 1,
    arrows: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };
  return (
    <>
      <div className="w-[100vw]  h-[80vh] bg-bg md:h-full   mx-auto pt-10 md:pt-30 ">
        {/* <Heading
          display="flex"
          firstHeading="Testimonials"
          secondHeading="Our Happy Customers"
          flexColType="flex-col"
          firstTextSize="text-2xl"
          secondTextSize="text-4xl"
        /> */}
        <div className="mb-6 ">
              <p className="text-6xl text-new text-center font-ursb capitalize ">Testimonials</p>
              {/* <span className="flex items-center gap-4">
              <p className="text-6xl text-new text-left font-ursb capitalize ">Our Happy </p>
              <p className="text-5xl font-semibold text-button text-left  font-ursb capitalize ">Customers</p>
              </span> */}
            </div>
        <div className="relative">
        <div className=""><img className="absolute opacity-10 z-10 -top-[12vw] left-[50%] -translate-x-1/2 -rotate-10 " src="/homepage/options-coffee-cup.svg" alt="" /></div>
        <Slider className="" {...settings}>
          
          {ReviewData.map((key, index) => (
            <div className="relative" key={index}>
              <ReviewCard
                reviewDesc={key.reviewDesc}
                reviewName={key.reviewName}
                reviewAddress={key.reviewAddress}
              />
            </div>
          ))}
        </Slider>
      </div>
      </div>


      <div className="w-full relative h-[50vh] md:h-[80vh] ">
      <iframe className="relative z-10"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d35122.05902161986!2d86.6853938699624!3d27.806291191252544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e908ea1c516e9b%3A0x7cadd8eabc521090!2sNamche%20Bazar%2C%20Namche%2056000!5e0!3m2!1sen!2snp!4v1740979386966!5m2!1sen!2snp"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
      </div>
    </>
  );
};

export default Testimonials;
