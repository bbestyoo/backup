import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Topcurl from "./top-curl";
import { motion } from "framer-motion";

function Navbar() {
  const location = useLocation();
  const pathname = location.pathname;
  const Links = [
    {
      title: "menu",
      link: "/menu",
    },
    {
      title: "about us",
      link: "/about-us",
    },
    {
      image: "/navimage.png",
      link: "/",
    },
    {
      title: "our ventures",
      link: "/our-ventures",
    },
    {
      title: "contact us",
      link: "/contact-us",
    },
  ];

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(100);
  console.log(lastScrollY);
  const handleScroll = () => {
    // If the current scroll is greater than the last scroll position, scroll down
    if (window.scrollY > 200 && window.scrollY > lastScrollY) {
      setShow(false); // Hide navbar
    } else {
      setShow(true); // Show navbar
    }
    setLastScrollY(window.scrollY); // Update last scroll position
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div className="navbar relative">
      <div
        className={`${
          show ? "translate-y-0" : "-translate-y-[160%]"
        } transition-all duration-300 ease-linear delay-50 wrapper fixed top-0 left-0 w-full z-40 bg-white `}
      >
        <div className="px-3 pt-3 ">
          <ul className="flex justify-center gap-20 font-subtitle text-black items-center capitalize font-bold ">
            {Links.map((el, i) => {
              return (
                <>
                  {el.title ? (
                    <li
                      key={i}
                      className={`cursor-pointer relative   ${
                        pathname == el.link && "text-subtitle"
                      }`}
                    >
                      <Link className="text-lg" to={`${el.link}`}>{el.title}</Link>
                      {
                        pathname == el.link && (
                      <svg
                        viewBox="0 0 286 73"
                        fill="none"
                        className="absolute -left-2 scale-[160%] -top-[0%]  "
                      >
                        <motion.path
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 2 }}
                          transition={{
                            duration: 1.25,

                            ease: "linear",
                          }}
                          d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
                          stroke="#FACC15"
                          strokeWidth="3"
                        />
                      </svg>
                      )
                    }
                    </li>
                  ) : (
                    <li className="cursor-pointer">
                      <Link to="/">
                        <img
                          height={100}
                          width={100}
                          src="/navimage.png"
                          alt="asdasd"
                        />
                      </Link>
                    </li>
                  )}
                </>
              );
            })}
            {/* <li className='cursor-pointer'><Link to="/menu">Menu</Link></li>
                        <li className='cursor-pointer'><Link to="/about-us">about us</Link></li>
                        <li className='cursor-pointer'><Link to="/"><img height={100} width={100} src="/navimage.png" alt='asdasd' /></Link></li>
                        <li className='cursor-pointer'><Link to="/our-ventures">our ventures</Link></li>
                        <li className='cursor-pointer'><Link to="/contact-us">contact us</Link></li> */}
          </ul>
        </div>
        <Topcurl />
      </div>
    </div>
  );
}

export default Navbar;
