import { PiTelegramLogo } from "react-icons/pi";
import { FaLocationDot } from "react-icons/fa6";
import { GiAngelWings } from "react-icons/gi";
import { LiaFacebookSquare } from "react-icons/lia";
import { RiLinkedinLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { AiFillTikTok } from "react-icons/ai";
import { FaSpotify } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";


const Footer = () => {

    const links = [
        {
            icon: <LiaFacebookSquare size={25} />
        },
        {
            icon: <RiLinkedinLine size={25} />
        },
        {
            icon: <FaInstagram size={25} />
        },
        {
            icon: <FiYoutube size={25} />
        },
        {
            icon: <AiFillTikTok size={25} />
        },
        {
            icon: <FaSpotify size={25} />
        },
    ]

    return (
        <>
        <div className="wrapper">
        <div className="relative ">
      <footer
       data-aos="fade-up"
       data-aos-duration="1000"
       data-aos-delay='300'
       className="bg-black text-white pt-48 py-16 px-14 w-[100vw] ">
        <div className="container mx-auto px-4 grid grid-cols-5 gap-x-7">
          <div className="col-span-2 mb-8 md:mb-0">
            <h2 className="text-md font-medium">Stay in touch with the herd and receive up to date insights, strategies and news.</h2>
            <div className="mt-4 flex">
              <input
                type="email"
                placeholder="Email"
                className="p-3 px-4 rounded-3xl bg-[#333333] text-white"
              />
              <button className="p-3 rounded-full bg-white text-black">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
          <div className=" col-span-3 flex gap-14">
          <div className="mb-8 md:mb-0">
            <h3 className="font-semibold mb-4 text-gray-400 text-[12px] ">Our Services</h3>
            <ul className="flex flex-col gap-1">
              <li>Social</li>
              <li>Paid</li>
              <li>Creative</li>
              <li>Influencer</li>
            </ul>
          </div>
          <div className="mb-8 md:mb-0 ">
            <h3 className="font-semibold mb-4 text-gray-400 text-[12px]">Company</h3>
            <ul className="flex flex-col gap-1">
              <li>About Us</li>
              <li>Newsletter</li>
              <li>Case&nbsp;Studies</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="mb-8 md:mb-0 ">
            <h3 className="font-semibold mb-4 text-gray-400 text-[12px]">Don&apos;t be a stranger</h3>
            <ul className="flex flex-col gap-1">
              <li className="flex gap-3"><p>
                <PiTelegramLogo  className="text-primary"/>
                </p>
                <p>
                    Email: <a href="mailto:hello@thesocialshepherd.com">hello@thesocialshepherd.com</a>
                    </p>
                    </li>
              <li className="flex gap-3"><p>
              
                <FaLocationDot className="text-primary" />
                </p>
                <p>
                    United Kingdom - Alexander House, James Street West, Bath, BA1 2BT
                    </p>
                    </li>
              <li className="flex gap-3">
                <p>
                    <FaLocationDot  className="text-primary"/>
                    </p>
                    <p>
                        United States - 160 Varick Street, 3rd Floor, New York, NY 10013
                        </p>
                        </li>
            </ul>
          </div>
          </div>

        </div>
          <div className="flex w-full items-center mt-8 md:mt-0">
            <button className="bg-[#333333] rounded-3xl text-white py-2 px-4  flex gap-3 items-center">
             <GiAngelWings className="text-primary"/>
              We&apos;re Hiring
            </button>
          </div>

          <div className="pb-5">
            <p className="text-lg font-bold mb-5 leading-tight">Social__ <br />Shepherd</p>
            <ul className="flex gap-1 mb-5">
               {links.map((el, i) => {
            return <li key={i} className='bg-white text-black w-fit p-2 rounded-full '>
                {el.icon}
            </li>
           })}
            </ul>
            <div className="flex justify-between mt-10">
                <div className="flex gap-3 text-[12px] text-gray-400">
                    <p>&copy; The Social Shepherd</p>
                    <p>All Rights Reserved</p>
                    <p>Privacy Policy</p>

                </div>
                <div>
                    <p className="flex gap-1 items-center text-[12px] text-gray-400">Website <FaRegStar className="text-primary" /> MadeByShape</p>
                </div>
            </div>
          </div>
      </footer>
      <div className="absolute -top-[40%] left-[10%]  rounded-3xl h-[500px] bg-primary text-black grid grid-cols-2 w-[80%]">
        <div className="leading-tight translate-y-[40%] col-span-1">
            <div className="mb-5 pl-20">
              <span className="text-white text-primary">
                Get an appointment
              </span>
            </div>
            <div className="pl-16">
            <div className="flex  w-fit group  transition-all items-center  justify-end">
            <div className=" group-hover:w-10 flex-shrink-0 group-hover:h-10 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-black rounded-full bg-gray-300">
              <FaArrowRightLong className='text-black' size={16} />
            </div>
            <button className="w-[150px] flex-1 text-black group-hover:translate-x-1 transition-all duration-300 py-3 ease-linear rounded-full bg-gray-300">
              Let&apos;s Chat
            </button>
            
            <div className=" h-10  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 w-10 flex items-center justify-center text-black rounded-full bg-gray-300">
              <FaArrowRightLong className='text-black' size={16} />

          </div>
            </div>
            </div>
        </div>
        <div
         data-aos="fade-up"
         data-aos-duration="1000"
         data-aos-delay='100'
         className="">
        <div className='absolute -top-7 -left-10  '>
            <svg viewBox="0 0 35 33" className="fill-current transition text-black w-4 h-4 | md:w-9 md:h-9">
<path d="M.107 19.722a5.088 5.088 0 0 1 1.617-.084c2.663.763 5.34 1.396 7.927 2.372 3.876 1.473 7.713 3.052 11.444 4.837a19.71 19.71 0 0 1 4.204 3.052 1.732 1.732 0 0 1 .374 1.633 1.8 1.8 0 0 1-1.564.64 15.77 15.77 0 0 1-3.754-1.22 691.449 691.449 0 0 1-14.686-7.301c-1.93-1-3.785-2.136-5.669-3.212l.107-.717ZM16.708 0c.539.134 1.053.35 1.526.64 2.052 1.84 4.173 3.632 6.05 5.647 2.823 3.051 5.547 6.172 8.133 9.414a20.022 20.022 0 0 1 2.41 4.623 1.755 1.755 0 0 1-.396 1.633 1.8 1.8 0 0 1-1.686-.114 16.124 16.124 0 0 1-2.853-2.77 725.989 725.989 0 0 1-9.919-13.107c-1.289-1.732-2.449-3.578-3.662-5.34L16.708 0Z"></path>
</svg>
            </div>
        <div>
                <Image className='rounded-3xl h-[500px] col-span-1]  ' height={500} width={1000} src={'/assets/images/layout1.webp'}  alt='asd'/>
            </div>
        </div>

      </div>
      </div>
      </div>


      </>

    );
  };
  
  export default Footer;
  