import "./App.css";
import About from "./component/About";
import Creativity from "./component/Creativity";
import Portfolio from "./component/Portfolio";
import blurball from "./assets/blurball.webp";
import { motion } from "framer-motion";

function App() {
  return (
    <>
      <div className="bg-black h-full overflow-hidden">
        <div className="flex relative justify-center w-full items-center h-screen ">
          <div className="absolute top-0 left-0">
            <motion.svg
              width="613"
              height="452"
              viewBox="0 0 613 452"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                strokeWidth="0.5"
                initial={{
                  pathLength: 0,
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                  pathLength: 1,
                  transition: { duration: 5, delay: 1, ease: "easeInOut" },
                }}
                d="M1 451L612 1"
                stroke="#17f700"
              />
            </motion.svg>
          </div>
          <div className="absolute top-0 left-0">
            <motion.svg
              width="1000"
              height="800"
              viewBox="0 0 613 452"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                strokeWidth="0.5"
                initial={{
                  pathLength: 0,
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                  pathLength: 1,
                  transition: { duration: 5, delay: 1, ease: "easeInOut" },
                }}
              d="M0.484871 279.944L1181.79 0.793788"
                stroke="#17f700"
                transform="rotate(45)"
              />
            </motion.svg>
          </div>
        
          <div className="absolute -top-[45%] -left-[35%]">
            <img height={1000} width={1000} src={blurball} alt="blurball" />
          </div>
          <div className="absolute -bottom-[70%] -right-[45%]">
            <img height={1000} width={1000} src={blurball} alt="blurball" />
          </div>

          <div className="text-8xl w-fit uppercase font-bold font-itc ">
            <h1 className="font-bold text-white font-itc">Be Wild!</h1>
            <span>
              <h1 className="text-primary font-bold">creative</h1>
            </span>
            <span className="flex gap-5">
              <p
                style={{
                  WebkitTextStroke: "3px #17f700",
                  color: "black",
                }}
                className=""
              >
                and
              </p>
              <p className="text-white">cool</p>
            </span>
          </div>
        </div>

        <About />
        <Creativity />
        <Portfolio />
      </div>
    </>
  );
}

export default App;
