'use client'
import Layout1, { Layout2 } from "./components/Layout";
import Podcast from "./components/Podcast";
import Home from './components/Home'
import { useEffect } from "react";
import "aos/dist/aos.css";
import Aos from "aos";
import OurServices from "./components/Our-services";
import SectionsFaq from "./components/SectionsFaq";
import Testimonials from "./components/Testimonials";
export default function Page() {


  useEffect(() => {
    
    Aos.init({ once: true });
  })
  return (
    <>
    <div className="overflow-hidden ">
      <Home />
      <div className="my-14">
      <OurServices/>
      </div>
      <div className="py-5 ">
        <Layout1 />

        <Layout2 />
      </div>

      
    </div>
      {/* <div className=" bg-gray-100">
        <div className="pb-20">
        <Services />
        </div>
        <Casestudies />
      </div> */}
    <div >
      <div className="md:mb-12">
        <Podcast />
      <SectionsFaq />
      <Testimonials />
      </div>

    {/* <Footer /> */}
    </div>
    </>
  
  );
}
