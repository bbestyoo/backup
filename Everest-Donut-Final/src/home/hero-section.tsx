import  { useRef } from 'react'
import Story from './story';
import Flavors from './flavors';
import Testimonials from './testimonials';
import Form from './form';
import Tictactoe from './tictactoe';
import BottomCurl from '../common/bottom-curl';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Hero() {

  const scrollRef = useRef(null)

  function handleScroll(){
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });

  }
  
  // const donut = [
  //   "/homepage/donut1.png",
  //   "/homepage/donut2.png",
  //   "/homepage/donut3.png",
  //   "/homepage/donut4.png",
  //   "/homepage/donut5.png",
  // ];
  const settings = {
    dots: false,
    arrows: false,
    fade: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    pauseOnHover: false
    
  };

  // localStorage.clear()
  return (
    <>
    <div className='homepage '>
      <div className='bg-background h-[100vh] relative px-32 pt-32  py-7'>
        <div className='wrapper flex justify-between w-full '>
      <div className='hero-text space-y-5 mt-20'>
        <div className='space-y-5 '>
        <p className='font-title text-title text-8xl'>Taste</p>
        <p className='font-subtitle text-subtitle text-7xl whitespace-nowrap capitalize'>The himalayan</p>
        </div>
        <div className=''>
        <p className='font-subtitle whitespace-nowrap text-subtitle text-7xl capitalize'>authentic flavor</p>
        </div>
        <div onClick={handleScroll} className='absolute cursor-pointer bottom-[7%] left-1/2 z-20 w-fit '>
  <svg width="40" height="40" viewBox="0 0 60 51" fill="black" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gradient" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#F53692" />
        <stop offset="50%" stopColor="#F43A8A" />
        <stop offset="100%" stopColor="#E4740B" />
      </linearGradient>
    </defs>
    <path 
      d="M58.5788 0.5L30 50L1.42117 0.5H58.5788Z" 
      stroke="white"
      className="animate-svg transition-all duration-500"
    />
  </svg>
</div>

        <div onClick={handleScroll} className='absolute cursor-pointer bottom-[8%] left-1/2 z-10'>
  <svg width="40" height="40" viewBox="0 0 60 51" fill="black" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gradient" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#F53692" />
        <stop offset="50%" stopColor="#F43A8A" />
        <stop offset="100%" stopColor="#E4740B" />
      </linearGradient>
    </defs>
    <path 
      d="M58.5788 0.5L30 50L1.42117 0.5H58.5788Z" 
      stroke="white"
      className="animate-upsvg transition-all duration-500"
    />
  </svg>
</div>
        
      </div>
      <div className=''>
        {/* <img height={500} width={500} src={"/homepage/hero.png"} alt='heroImage'/> */}
        <div className="relative ">
    <div className="hero-donut slider-container w-[400px] mx-auto relative z-20">
  <Slider className=" " {...settings}>
    <div className="  h-[90vh] mt-12 w-fit ">
      <img className="animate-spin origin-center  w-[380px] h-[380px] " height={400} width={500} alt="asdasd" src={"/homepage/donut1.png"} />
    </div>
    <div className="  h-[90vh] mt-12 w-fit ">
      <img className="animate-spin origin-center w-[380px] h-[380px] " height={400} width={500} alt="asdasd" src={"/homepage/donut2.png"} />
    </div>
    <div className="  h-[90vh] mt-12 w-fit ">
      <img className="animate-spin origin-center w-[380px] h-[380px] " height={400} width={500} alt="asdasd" src={"/homepage/donut3.png"} />
    </div>
    <div className="  h-[90vh] mt-12 w-fit ">
      <img className="animate-spin origin-center w-[380px] h-[380px] " height={400} width={500} alt="asdasd" src={"/homepage/donut4.png"} />
    </div>  
  </Slider>
</div>
{/* <div
        // ref={shadowImageRef}
        className="absolute animate-scale-anim  rounded-tr-[7.5rem] rounded-tl-[7.5rem]  rounded-bl-[8rem] rounded-br-[8rem] -translate-x-1/2 top-[76%] left-1/2  -translate-y-1/2  bg-black blur-xl w-[100px] h-[30px]"
      ></div> */}

    </div>
      </div>
     <BottomCurl />
        </div>
      </div>
    </div>
    <div ref={scrollRef}>
    
    <Story />
    </div>
    <Flavors />
    <Testimonials />
    <Form />
    <Tictactoe />
    </>
  )
}

export default Hero