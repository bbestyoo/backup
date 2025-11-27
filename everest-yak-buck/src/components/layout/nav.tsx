import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Links } from "../../constants/nav-links";

function Navbar() {
    
    const location = useLocation();
    const pathname = location.pathname;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        let lastScrollY = window.scrollY;
        console.log(lastScrollY)
        const handleScroll = () => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > 50) {
            setIsSticky(currentScrollY > lastScrollY);
            setIsScrolled(true) 
            // Show on scroll down, hide on scroll up
          } else {
            setIsSticky(false); // Show when at top
            setIsScrolled(false)
          }
          lastScrollY = currentScrollY;
        };
      
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);


    return (
        <div className="wrapper ">
            <div>

            <div id="navbar" className={ `hidden border-b border-new md:block ${isSticky ? "-translate-y-[100%] " : "translate-y-0 "} ${!isScrolled ? "bg-transparent" : "bg-[#6F4E37]"} transition-all duration-300 delay-75 h-[17vh]  xl:h-[14vh] navbar px-4 sm:px-8 md:px-12 lg:px-16 w-full  z-50 fixed top-0 left-0 ` }>
                {/* Desktop Navigation */}
                <ul className="flex justify-center gap-20 items-center w-full h-[14vh] ">
                    {Links.map((el, i) => (
                        <li key={i}>
                            {el.title ? (
                                <div className={`cursor-pointer ${
                                    pathname === el.link ? "text-big font-semibold" : ""
                                }  hover:text-green-300 hover:font-semibold  $ w-[80px]`}>
                                    <Link className={`${isScrolled ? "text-white" : "text-new "} text-base hover:font-bold  lg:text-xl whitespace-nowrap font-fustat capitalize font-ursb  `} to={el.link}>
                                        {el.title}
                                    </Link>
                                </div>
                            ) : (
                                <div className="cursor-pointer  hover:scale-110">
                                    <Link to="/">
                                        <img
                                            className=" max-w-[6vw]"
                                            src="/homepage/logo-img.svg"
                                            alt="Yak Donut Logo"
                                        />
                                    </Link>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
        </div>
                {/* Mobile Navigation */}
                <div className="block md:hidden z-30 bg-green-100 p-5">
                <div className=" flex justify-between items-center">
                    <Link to="/">
                        <img
                            height={50}
                            width={50}
                            src="/homepage/logo-img.svg"
                            alt="Yak Donut Logo"
                        />
                    </Link>
                    
                    {/* Hamburger Icon */}
                    <button onClick={toggleMenu} className="focus:outline-none">
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="24" 
                            height="24" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="black" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            className="text-title"
                        >
                            {isMenuOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </>
                            ) : (
                                <>
                                    <line x1="3" y1="12" x2="21" y2="12"></line>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <line x1="3" y1="18" x2="21" y2="18"></line>
                                </>
                            )}
                        </svg>
                    </button>
                </div>
                </div>
                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="block md:hidden absolute top-[10%] left-0 w-full bg-green-100 py-4 px-4 z-40">
                        <ul className="flex flex-col gap-4">
                            {Links.filter(link => link.title).map((el, i) => (
                                <li 
                                    key={i} 
                                    className={`cursor-pointer ${
                                        pathname === el.link ? "text-big font-semibold" : "text-title"
                                    } hover:text-big`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <Link className="text-lg font-fustat capitalize block py-2 text-green-900" to={el.link}>
                                        {el.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>

    );
}

export default Navbar;