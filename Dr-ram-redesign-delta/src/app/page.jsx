'use client'
import Carousel from "./components/Carousel";
import Layout1, { Layout2 } from "./components/Layout";
import Carousel2 from "./components/Carousel2";
import Footer from "./components/Footer";
import Services, { Casestudies } from "./components/Services";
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
    <div className="overflow-hidden">
      <Home />
      <div className="my-10">
      <OurServices/>
      </div>
      <div className="my-12">
        <Layout1 />

      </div>
      <div className="my-10">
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
      <div className="mb-[300px]">
        <Podcast />
      <SectionsFaq />
      <Testimonials />
      </div>

    {/* <Footer /> */}
    </div>
    </>
  
  );
}
