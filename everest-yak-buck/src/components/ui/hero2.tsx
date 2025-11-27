import { useEffect, useState } from "react";

const Hero2 = () => {
  const [isHover, setIsHover] = useState<boolean>(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isHover) return; // Disable cursor if not inside the component
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [isHover]);

  return (
    <>
      <div className="mt-0 h-[100dvh] bg-[#D2B48C] cursor-pointer ">
        <div className="w-full relative pt-20 flex items-center justify-center h-full">
          <img
            className=" absolute top-24 right-10 w-[9vw]"
            src="/homepage/coffee-options/up.png"
            alt=""
          />
          <img
            className=" absolute top-0 left-10  w-[9vw] blur-[3px]"
            src="/homepage/coffee-options/bean1.png "
            alt=""
          />
          <img
            className=" absolute -bottom-[10%] left-[17%] z-[28] w-[9vw] blur-[3px] "
            src="/homepage/coffee-options/bean2.png "
            alt=""
          />
          <img
            className=" absolute top-1/2 right-10 z-[28] w-[9vw] "
            src="/homepage/coffee-options/bean3.png "
            alt=""
          />
          <img
            className=" absolute bottom-3 left-10 w-[9vw]"
            src="/homepage/coffee-options/down.png"
            alt=""
          />
          <div className=" absolute top-[19%] left-[52%] -translate-x-1/2 w-[23vw] rounded-full bg-[#6F4E37] z-[25] h-[85vh] skew-12 "></div>
          <div className=" absolute top-[17%] left-[52.5%] -translate-x-1/2 w-[23vw] rounded-full border-[#174138] border-2  h-[80vh] skew-12 "></div>
          <div
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            className={`group relative cursor-none `}
          >
            <div
              className={`${
                !isHover ? "hidden" : "block"
              } w-[100px] h-[100px] bg-bg z-20 rounded-full fixed top-0 left-0 `}
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                transition: "transform  linear",
              }}
            ></div>
            <p
              style={{
                WebkitTextStrokeWidth: "3px",
                WebkitTextStrokeColor: "#174138",
              }}
              className=" text-[11vw] text-center uppercase text-transparent relative z-30 leading-[120px] font-bold  font-ursb"
            >
              taste the <br /> himalayan{" "}
            </p>
            <p className=" absolute top-0 text-center   text-[11vw] uppercase text-[#174138] leading-[120px] font-bold z-10 font-ursb ">
              taste the <br /> himalayan{" "}
            </p>
          </div>
          <div>
            {" "}
            <img
              className="w-[26vw] animate-wiggle absolute top-[47%] -translate-x-1/2 -translate-y-1/3 left-1/2 mx-auto z-[28]  "
              src="./homepage/hero2/coffee-hero.png"
              alt="yakbuck-cup"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero2;
