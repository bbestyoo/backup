"use client";
import { useEffect, useState } from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import { FaArrowUp } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { FaCar } from "react-icons/fa";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { LiaStethoscopeSolid } from "react-icons/lia";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { ProfileForm } from "./Navbar";


const Footer = () => {
    const [open, setOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: false, // Trigger the counter only once
    threshold: 0.2, // 50% of the element needs to be in view
  });

  useEffect(() => {
    // Show/hide the scroll-to-top button based on scroll position
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    // Scroll to the top of the page with smooth animation
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="wrapper">
        <div ref={ref} className="relative ">
          <div className=" mb-5 rounded-3xl h-full py-5 sm:py-16 lg:p-0 lg:h-[80vh] w-[95%] text-black mx-auto relative  overflow-hidden">
            <div className="relative rounded-3xl z-30 p-4 flex flex-col md:h-full justify-center items-center">
              <span className="text-white text-3xl sm:text-heading md:text-title md:text-white text-center leading-1 sm:leading-[60px]">
                If you think you need Dr.Ram
              </span>
              <div className="p-4 w-full flex items-center justify-center">
                {/* <div className="flex  w-fit group  transition-all items-center  justify-end">
                  <div className=" group-hover:w-10 flex-shrink-0 group-hover:h-10 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black group-hover:translate-x-1  ">
                    <FaArrowRightLong className="text-white" size={16} />
                  </div>
                  <button className=" md:w-[200px] flex-1 text-white text-md md:text-xl group-hover:translate-x-1 transition-all duration-300 p-3 ease-linear rounded-full bg-black">
                    Get Appointment
                  </button>

                  <div className=" h-10  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 w-10 flex items-center justify-center text-white rounded-full bg-black">
                    <FaArrowRightLong className="text-white" size={16} />
                  </div>
                </div> */}
                 <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <div className="flex items-start gap-6">
        <div
  className="flex w-full group transition-all items-start justify-center "
>
  <div className="group-hover:translate-x-4 h-10 w-10 lg:h-12 lg:w-12 flex-shrink-0 scale-0 group-hover:scale-100 transition-all ease-in-out duration-300 flex items-center justify-center text-white rounded-full bg-black">
    <FaArrowRightLong className="text-white" size={16} />
  </div>
  <button
    className="text-white p-2 md:py-3 transition-all duration-300 ease-linear rounded-full bg-black 
    w-[150px] md:w-[150px] lg:w-[180px] text-sm lg:text-base group-hover:translate-x-4"
  >
    Get an Appointment
  </button>
  <div
    className="h-9 w-9 lg:h-12 lg:w-12 flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 flex items-center justify-center text-white rounded-full bg-black"
  >
    <FaArrowRightLong className="text-white"  size={16} />
  </div>
</div>
        </div>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>
          </DrawerTitle>
        </DrawerHeader>
          
        <ProfileForm className="px-4" />
        <DrawerFooter className="pt-2">
          
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
              </div>
            </div>
            <div className="absolute h-full w-full opacity-30 md:opacity-70 top-0 left-0 bg-primary z-20"></div>
            <Image
              className="bg-transparent w-full md:h-full absolute top-0 left-0 z-10 object-cover "
              src="/assets/images/footer.bmp"
              alt=""
              height={300}
              width={300}
            />
          </div>
          <div className=" flex flex-wrap items-center justify-center sm:flex-nowrap sm:flex sm:flex-row w-full sm:justify-center sm:items-center h-fit md:py-16 lg:p-0 lg:h-[300px] gap-16 bg-gray-100">
            <div className="w-fit">
              <div className=" text-center text-3xl text-black flex items-center justify-center mb-3">
                {inView && (
                  <CountUp
                    start={0}
                    end={10}
                    duration={3}
                    suffix="+"
                    className="text-2xl md:text-3xl lg:text-5xl text-black"
                  />
                )}
              </div>
              <p className="text-gray-600 text-lg sm:text-md md:text-lg text-center capitalize">
                years of experience
              </p>
            </div>

            <div className="w-fit">
              <div className=" text-center text-3xl text-black flex items-center justify-center mb-3">
                {inView && (
                  <CountUp
                    start={0}
                    end={23}
                    duration={3}
                    suffix="+"
                    className="text-2xl md:text-3xl lg:text-5xl text-black"
                  />
                )}
              </div>
              <p className="text-gray-600 text-lg sm:text-md md:text-lg  text-center capitalize">
                clients in family
              </p>
            </div>

            <div className="w-fit">
              <div className=" text-center text-3xl text-black flex items-center justify-center mb-3">
                {inView && (
                  <CountUp
                    start={0}
                    suffix="+"
                    end={6}
                    duration={3}
                    className="text-2xl md:text-3xl lg:text-5xl text-black"
                  />
                )}
              </div>
              <p className="text-gray-600 text-lg sm:text-md md:text-lg text-center capitalize">
                seminar conducted
              </p>
            </div>

            <div className="w-fit">
              <div className=" text-center text-3xl text-black flex items-center justify-center mb-3">
                {inView && (
                  <CountUp
                    start={0}
                    end={1000}
                    duration={3}
                    suffix="+"
                    className="text-2xl md:text-3xl lg:text-5xl text-black"
                  />
                )}
              </div>
  <p className="text-lg sm:text-md md:text-lg text-gray-600 text-center capitalize">
                treated patients
              </p>
            </div>
          </div>

          <footer className="bg-cyan-700 text-black w-full ">
            <div className="">
              <div className="">
                <div className=" flex justify-between gap-0 gap-x-5 sm:gap-5 md:gap-10 flex-wrap sm:p-5 pt-5 lg:pt-10 pl-5 sm:px-0 text-white">
                  <div className="py-4 sm:py-5 rounded-3xl sm:px-10">
                    <p className="text-2xl font-bold ">Get In Touch</p>
                    <p className="flex items-center gap-3 my-4 ">
                      <LiaStethoscopeSolid size={30} />
                      <span className="text-3xl font-bold text-yellow-400">
                        Dr.Ram
                      </span>
                    </p>
                    <a
                      href="https://www.google.com/maps/place/27%C2%B043'38.5%22N+85%C2%B018'24.2%22E/@27.727349,85.3041597,17z/data=!3m1!4b1!4m4!3m3!8m2!3d27.727349!4d85.3067346?entry=ttu&g_ep=EgoyMDI1MDEyOS4xIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 mb-2"
                    >
                      <FaLocationDot />
                      123 Street, New York, USA
                    </a>
                    <a
                      href="https://wa.me/+9779841845321"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 mb-2"
                    >
                      <FaPhone />
                      +977-9841845321
                    </a>
                    <a
                      href="mailto:example@example.com"
                      className="flex items-center gap-3"
                    >
                      <IoMdMail />
                      info@example.com
                    </a>
                  </div>
                  <div className="py-4 sm:p-5 rounded-3xl sm:px-10 text-white">
                    <p className="text-2xl font-bold mb-4">Quick Links</p>
                    <ul className="text-left flex flex-col gap-1">
                      <a>
                        <li className="flex gap-1 items-center">
                          <MdKeyboardArrowRight size={27} /> About Us
                        </li>
                      </a>
                      <a>
                        <li className="flex gap-1 items-center">
                          <MdKeyboardArrowRight size={27} /> Contact Us
                        </li>
                      </a>
                      <a>
                        <li className="flex gap-1 items-center">
                          <MdKeyboardArrowRight size={27} /> Our Services
                        </li>
                      </a>
                      <a>
                        <li className="flex gap-1 items-center">
                          <MdKeyboardArrowRight size={27} /> Terms & Condition
                        </li>
                      </a>
                    </ul>
                  </div>
                  <div className=" w-fit px-6">
                    <div className=" pt-5 rounded-3xl sm:px-10 flex flex-col justify-center items-center lg:flex lg:flex-col lg:justify-start">
                      <Image
                        height={80}
                        width={80}
                        src={"/assets/images/logo.png"}
                        alt="asdasd"
                        className="text-start w-full h-full"
                      />
                    </div>
                    <div className="my-4">
                      <p className="font-bold text-xl">Follow Me</p>
                      <ul className="flex mt-4 gap-1">
                        <li className="border border-white p-3 hover:bg-white hover:text-black">
                          <FaTwitter />
                        </li>
                        <li className="border border-white p-3 hover:bg-white hover:text-black">
                          <FaFacebookF />
                        </li>
                        <li className="border border-white p-3 hover:bg-white hover:text-black">
                          <FaYoutube />
                        </li>
                        <li className="border border-white p-3 hover:bg-white hover:text-black">
                          <FaLinkedinIn />
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="bg-last grid md:grid-cols-1 text-start sm:text-center lg:text-left lg:grid-cols-2 pl-5  sm:pl-0 sm:px-16 py-2"
              >
                <div className="lg:px-10">
                  <span className="text-white">© </span>
                  <span className="text-yellow-400">Dr.Ram Lamichhane,</span>
                  <span className="text-white">All Right Reserved.</span>
                </div>
                <div className=" text-start lg:text-end  flex gap-2 items-center justify-start sm:flex sm:items-start sm:justify-center lg:flex lg:justify-end lg:items-start">
                  <p className="text-yellow-400">Designed and Developed by:</p>
                  <p onClick={() => window.location.href = 'https://www.webxnep.com/'}
 className="">
                    {" "}
                    <svg
                      className="h-fit hover:scale-110 cursor-pointer"
                      width="60"
                      height="20"
                      viewBox="0 0 238 74"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M66.7355 30.667L58.1754 52.5818L45.675 20.8291H36.0279L23.6633 52.5139L15.1032 30.5991C12.7933 24.6964 7.08655 20.7612 0.700439 20.7612L18.9076 67.1011H28.4868L40.9873 35.3485L53.3519 67.1011H62.999L81.2062 20.7612C74.8201 20.7612 69.1133 24.6964 66.8035 30.5991L66.7355 30.667Z"
                        fill="white"
                      />
                      <path
                        d="M104.304 20.8286C98.122 20.8286 92.3474 23.2033 87.9314 27.6134C83.5155 32.0235 81.1377 37.7905 81.1377 43.9646C81.1377 50.1388 83.5155 56.0415 87.9314 60.3837C92.3474 64.726 98.122 67.1685 104.304 67.1685C108.109 67.1685 111.845 66.2865 115.106 64.5903C118.231 62.962 121.017 60.5194 123.123 57.6698L123.802 56.72L115.854 50.9529L115.174 51.9028C113.951 53.5311 112.389 54.9559 110.555 55.9058C108.652 56.9235 106.478 57.3984 104.304 57.3984C98.8014 57.3984 93.9099 53.9382 91.9397 48.9175H127.539V44.0325C127.539 37.8583 125.161 32.0913 120.745 27.6812C116.329 23.2711 110.555 20.8964 104.304 20.8964V20.8286ZM104.304 30.5987C109.875 30.5987 114.767 33.991 116.805 39.0118H91.9397C93.9099 33.991 98.8014 30.5987 104.304 30.5987Z"
                        fill="white"
                      />
                      <path
                        d="M174.281 27.6138C169.933 23.2716 164.09 20.8291 157.84 20.8291C153.084 20.8291 148.397 22.3217 144.524 25.1035V10.1092C144.524 4.68135 140.108 0.339111 134.741 0.339111V67.169H157.908C164.158 67.169 170.001 64.7943 174.349 60.3842C178.697 55.9741 181.142 50.2071 181.142 43.9651C181.142 37.7231 178.697 32.0239 174.349 27.6138H174.281ZM171.02 46.6111C170.001 51.9033 165.789 56.1098 160.489 57.1275C159.606 57.3311 158.723 57.3989 157.908 57.3989H144.524V44.0329C144.524 43.4223 144.524 42.8795 144.66 42.2689C145.407 36.2983 150.231 31.4812 156.209 30.8027C165.245 29.6493 172.854 37.5874 171.088 46.679L171.02 46.6111Z"
                        fill="white"
                      />
                      <path
                        d="M225.437 6.92065H237.598L188.548 73.8183H176.387L225.437 6.92065Z"
                        fill="url(#paint0_linear_70_2)"
                      />
                      <path
                        d="M193.303 20.8286L202.95 33.991H190.721L193.303 20.8286Z"
                        fill="#5C53A3"
                      />
                      <path
                        d="M202.95 33.9915L196.836 42.3367L190.721 33.9915H202.95Z"
                        fill="#32C5F4"
                      />
                      <path
                        d="M181.074 20.8286H193.303L190.721 33.991L181.074 20.8286Z"
                        fill="#ED228B"
                      />
                      <path
                        d="M215.043 67.169L205.396 54.0066H217.624L215.043 67.169Z"
                        fill="#F57E20"
                      />
                      <path
                        d="M205.396 54.0061L211.51 45.6609L217.624 54.0061H205.396Z"
                        fill="#FECF0A"
                      />
                      <path
                        d="M227.272 67.169H215.043L217.625 54.0066L227.272 67.169Z"
                        fill="#EF3F23"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_70_2"
                          x1="227.476"
                          y1="4.95307"
                          x2="186.658"
                          y2="75.697"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stop-color="#0D85C8" />
                          <stop offset="0.51" stop-color="#652C8E" />
                          <stop offset="1" stop-color="#DF0D7B" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </p>
                </div>
                {isVisible && (
                  <button
                    onClick={scrollToTop}
                    className="bg-black rounded-full text-white p-4 fixed bottom-7 right-9 z-50  transition-opacity duration-300 ease-in-out hover:opacity-75 "
                  >
                    <FaArrowUp size={19} />
                  </button>
                )}
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default Footer;
