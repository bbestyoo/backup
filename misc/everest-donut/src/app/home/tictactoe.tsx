import React from 'react'
import Image from "next/image"
import { useEffect, useState } from "react";
import Popup from './Popup';

function Tictactoe() {

  const [isHover, setIsHover] = useState<boolean>(false)
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPopupOpen, setIsPopupOpen] = useState(false);


  useEffect(() => {
    if (isPopupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isPopupOpen]);

  useEffect(() => {
    if (!isHover || isPopupOpen) return; // Disable cursor if not inside the component
    console.log(isPopupOpen)

    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [isHover, isPopupOpen]);

  // if (!isHover) return null;

  
  return (
    <div>
        <div>
            <div    onClick={() => setIsPopupOpen(true)} onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)} className='flex items-center justify-between px-32 my-20 cursor-[url("/homepage/tictactoe.png"),pointer]'>
                <Image src={"/homepage/tictactoe.png"} alt='tictactoe' height={300} width={300} />
                <div className=' relative'>
                    <p className='text-title font-title text-6xl uppercase mb-5'>PLAY AND WIN <br />
                    EXCITING REWARDS</p>
                    <button       
 className={`absolute text-white bg-button capitalize px-5 py-3 rounded-3xl shadow-xl shadow-button ${isHover ? "hidden" : "block"} `}>Play Now</button>
                    <div
      className={`${!isHover ? "hidden" : "block"} fixed top-0 left-0 `}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: "transform 0.1s linear",
      }}
    >
      <button       
 className='text-white bg-button capitalize px-5 py-3 rounded-3xl shadow-xl shadow-button'>Play Now</button>
     
    </div>
                </div>
                <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />

            </div>
        </div>
    </div>
  )
}

export default Tictactoe