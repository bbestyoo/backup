import Heading from "@/components/shared/heading/heading";
import { OurStoryData } from "../../../db/mockData";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OurStory = () => {

  const imgRef = useRef(null);
  const imgRef2 = useRef(null);
  const imgRef3 = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      imgRef.current,
      { x: "200%", opacity: 0 }, // Start position (off-screen)
      {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 80%", // Starts animation when image is 80% in view
          toggleActions: "play none none none",
          scrub: 1
        },
        
      }
    );
    gsap.to("body", {
      backgroundColor: "black",
      duration: 0.5,
      scrollTrigger: {
        trigger: pageRef.current,
        start: "top 40%", // When 10% of the section is in view
        end: "bottom 50%",
        toggleActions: "play none none none", // Reverse when scrolling back up
        onLeave: () => gsap.to("body", { backgroundColor: "white", color: "black" }), // On exit
        onLeaveBack: () => gsap.to("body", { backgroundColor: "white", color: "black" }), // On re-enter
      },
    },);

    gsap.fromTo(
      imgRef2.current,
      { x: "-100%", opacity: 0 }, // Start position (off-screen)
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: imgRef2.current,
          start: "top 80%", // Starts animation when image is 80% in view
          toggleActions: "play none none none",
          scrub: 1
        },
        
      }
    );
    gsap.fromTo(
      imgRef3.current,
      { x: "100%", opacity: 0 }, // Start position (off-screen)
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: imgRef3.current,
          start: "top 80%", // Starts animation when image is 80% in view
          toggleActions: "play none none none",
          scrub: 1
        },
        
      }
    );
  }, []);



  return (
    <>
      <div className="w-6/10 mx-auto mb-20 text-ternary">
        <div className="w-full flex flex-col gap-20">
        <div
        className={`w-full h-[550px] flex ${
          OurStoryData[0].i === 1 && "flex-row-reverse"
        } gap-x-20 items-center`}
      >
        <div className="w-1/2">
          <Heading
            display="flex"
            secondHeading={OurStoryData[0].firstHeading}
            firstHeading={OurStoryData[0].secondHeading}
            firstTextSize="text-xl"
            secondTextSize="text-4xl"
            flexColType={`${OurStoryData[0].i === 0 ? "flex-col" : "flex-col-reverse"}`}
          />
          <p className="text-center">{OurStoryData[0].paragraph}</p>
        </div>
        <div className="w-1/2">
          <img
          ref={imgRef}
            className="w-full h-[550px] object-contain"
            src={OurStoryData[0].storyImg}
            alt="story-img"
          />
        </div>
      </div>
      <div
      ref={pageRef}
        className={`w-full h-[550px] flex ${
          OurStoryData[1].i === 1 && "flex-row-reverse"
        } gap-8 items-center`}
      >
        <div ref={imgRef2} className="w-1/2">
          <Heading
            display="flex"
            firstHeading={OurStoryData[1].firstHeading}
            textcolor="true"
            secondHeading={OurStoryData[1].secondHeading}
            firstTextSize="text-xl"
            secondTextSize="text-4xl"
            flexColType={`${OurStoryData[1].i === 0 ? "flex-col" : "flex-col-reverse"}`}
          />
          <p className="text-center text-gray-200">{OurStoryData[1].paragraph}</p>
        </div>
        <div className="w-1/2">
          <img
            className="w-full h-[550px] object-contain"
            src={OurStoryData[1].storyImg}
            alt="story-img"
          />
        </div>
      </div>
      <div
        className={`w-full h-[550px] flex ${
          OurStoryData[2].i === 1 && "flex-row-reverse"
        } gap-8 items-center`}
      >
        <div className="w-1/2">
          <Heading
            display="flex"
            firstHeading={OurStoryData[2].firstHeading}
            secondHeading={OurStoryData[2].secondHeading}
            firstTextSize="text-xl"
            secondTextSize="text-4xl"
            flexColType={`${OurStoryData[2].i === 0 ? "flex-col" : "flex-col-reverse"}`}
          />
          <p className="text-center">{OurStoryData[2].paragraph}</p>
        </div>
        <div className="w-1/2">
          <img
            ref={imgRef3}
            className="w-full h-[550px] object-contain"
            src={OurStoryData[2].storyImg}
            alt="story-img"
          />
        </div>
      </div>
        </div>
      </div>
    </>
  );
};

export default OurStory;
