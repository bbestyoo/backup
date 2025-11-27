import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const CoffeeSection = () => {
  const sectionRef = useRef(null);
  const textDivRef = useRef(null);
  const imgref = useRef(null);
  const imgref2 = useRef(null);

  useEffect(() => {
    // Create a timeline for our animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        scrub: true,
      }
    });
    tl.fromTo(
      imgref.current,{
        scale: 0.3,
        opacity: 1,
        y:0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        y:-200
      }
    )
    tl.to(
      imgref2.current,{
        opacity:0
      
      },
      0
    )
    // Animate the text div from right to center
    tl.fromTo(
      textDivRef.current,
      { 
        opacity: 0 
      },
      { 
        opacity: 1, 
        duration: 1 
      }
    );

    // Gradually change background color from green to black
    tl.to(
      sectionRef.current,
      {
        backgroundColor: '#fff',
        duration: 2
      },
      0 // Start at the same time as the text animation
    );

   
    // Clean up ScrollTrigger when component unmounts
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className="w-full  h-[50vh] sm:h-[100vh] md:py-10 bg-bg -mt-1  relative "
    >
      <div  className=" flex items-center md:items-center justify-center h-full relative">
        <img ref={imgref2} className='opacity-100 max-w-[50vw]' src="/animation/machine.png" alt="" />
        <img ref={imgref}
          src="./homepage/options-cup-of-coffee.svg" 
          alt="cup-of-coffee" 
          className="absolute max-w-[80vw] top-[36vw] md:top-[9vw] z-10"
        />
        <div 
          ref={textDivRef} 
          className="w-[335px] absolute right-1/2 translate-x-1/2 md:right-[25%] top-[50%]  mb-8 px-2.5 py-6 bg-green-900 z-20 backdrop-blur-sm rounded-2xl opacity-0"
        >
          <p className="text-center text-white">
            Here in the heart of Namche, you're never just a customer—you're a traveler, 
            a storyteller, and a friend. Let's share a cup and a moment together.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoffeeSection;