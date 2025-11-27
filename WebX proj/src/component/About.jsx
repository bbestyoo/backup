import React, { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import portrait from "../assets/portrait.svg";
import bone from "../assets/bone.svg";

gsap.registerPlugin(ScrollTrigger);

function About() {
  useEffect(() => {
    gsap.to(".bone", {
      height: "100%",
      duration: 10,
      scrollTrigger: {
        trigger: ".portrait",
        start: "top 20%",
        end: "botton bottom",
        scrub: 1,
        
      },
    });
  });

  return (
    <div className="flex justify-center h-full w-full px-5 ">
      <div className="mx-auto mt-24 ">
        <div className="py-10 mx-auto w-1/2 text-center relative z-20 text-div overflow-hidden">
          <h1 className=" text-primary text-aboutus z-20">About me</h1>
        </div>
        <div className="portrait relative overflow-visible w-[100vw] ">
            <div className="w-1/2  mx-auto">

          <img
            className=""
            height={700}
            width={700}
            src={portrait}
            alt="portrait"
            />
            </div>

          <div className="h-0 w-[100%]  border-b-2 border-[#17f700] overflow-hidden absolute top-0 right-0 bone">
            <img className="mx-auto" height={670} width={640} src={bone} alt="bone" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
