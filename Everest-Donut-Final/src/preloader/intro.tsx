import  { useEffect, useState } from 'react'
import { Typewriter } from 'react-simple-typewriter'
import App from '../App'


function Intro() {
  const [done, setDone] = useState(false) 
  const typeSpeed = 80; // Match your Typewriter speed
  const text = "Sorry No is off the menu because Yes is the only way we can treat ourselves.";
  const delayAfterTyping = 1000; 
  const totalDuration = text.length * typeSpeed + delayAfterTyping;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDone(true);
      localStorage.setItem("preloader", "true");
    }, totalDuration + 1500);

    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  // localStorage.clear()

  return (
    <>
    {
      !done ? (
    <div className='wrapper h-screen flex flex-col  justify-center px-32 gap-10 bg-contain'>
      <div className='text-subtitle  text-3xl  h-[250px]'>
            <Typewriter   words={["Sorry No is off the menu because Yes is the only way we can treat ourselves."]}
            cursor
            // cursorBlinking
            typeSpeed={50}
            delaySpeed={500}
            />
            </div>
    </div>
    ) : <App />
  }
    </>

  )
}

export default Intro
// export default transition(Intro)