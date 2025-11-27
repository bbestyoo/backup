"use client";
import React, { useEffect, useState } from 'react'
import { FaArrowRightLong, FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import Popup from './Popup'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const Navbar = () => {

  
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = React.useState(false)
  const [isSticky, setIsSticky] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
  
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 50) {
        setIsSticky(currentScrollY > lastScrollY); 
        setIsScrolled(true)
        // Show on scroll down, hide on scroll up
      } else {
        setIsSticky(false); // Show when at top
      }
      lastScrollY = currentScrollY;
    };
  
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  

  const router = useRouter()
const links = [
  {
      title: 'home',
      link: '/'
  },
  {
      title: 'about me',
      link: '/about-me'
  },
  {
      title: 'psychiatry',
      link: '/psychiatry'
  },

]


const pathname = usePathname();
console.log("pathname",pathname)
useEffect(() => {
  const titleName = links.filter((link)=> {
    
    if(link.link === pathname.toString()){
      return link.link
    }

  })
  console.log("titleName",titleName)
  document.title = `Dr. Ram- ${titleName[0]?.title}` || "Dr. Ram";
}, [pathname]);



  return (
    
    <header className={`md:${isSticky ? "sticky top-0 -translate-y-[100%] left-0  transition-all ease-in duration-300" : " sticky top-0 left-0 translate-y-0"  } bg-white z-50 relative top-0 left-0 transition-all ease-in duration-300`}>
      
      <nav className="flex justify-between items-center w-[100%] mx-auto py-4 px-8">
        <div onClick={()=>router.push('/')} className='flex w-full gap-10 items-center'>
        <div>
          <Image
          height={80}
          width={80}
            className="w-16 sm:w-24 md:w-28 lg:w-28 cursor-pointer p-3 bg-primary rounded-md"
            src="/assets/images/logo.png"
            alt="Logo"
          />
        </div>
        <div
          className={`absolute top-[72px] sm:static  sm:min-h-fit left-0 w-full flex items-center px-5 
          sm:flex md:w-fit transition-all duration-300 ease-in-out ${
            isOpen ? "block  h-[200px] sm:h-fit  sm:w-[40vw]" : "hidden"
          }`} 
        >
          <ul className={` hidden bg-white w-fit md:flex md:items-center  gap-1 `}>
            {links.map(
              (item, i) => (
                <li key={i}>
                  <a className={`${pathname == item.link && "underline underline-offset-8 decoration-primary text-footer font-semibold "} hover:text-footer hover:font-bold p-5 hover:scale-110 md:hover:font-normal md:hover:scale-0 capitalize whitespace-nowrap`} href={`${item.link}`}>
                    {item.title}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
        </div>
        {/* Appointment*/}
            <div className=''>
              <div className='hidden md:block'>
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
    w-[120px] md:w-[120px] lg:w-[150px] text-sm lg:text-base group-hover:translate-x-4"
  >
    Appointment
  </button>
  <div
    className="h-10 w-10 lg:h-12 lg:w-12 flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 flex items-center justify-center text-white rounded-full bg-black"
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
    <div
            className="text-3xl mt-1 cursor-pointer md:hidden"
          >
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div variant="outline">
        {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </div>
      </DialogTrigger>
      <DialogContent className="bg-gradient-to-tl from-cyan-400 via-cyan-600 to-primary">
        <div className='p-2 sm:p-10 w-[250px] sm:w-[310px] h-fit flex flex-col gap-5 justify-center items-center '>
        {links.map(
              (item, i) => (
                <li className='list-none' key={i}>
                  <a className={`${pathname == item.link && "underline underline-offset-8 decoration-white text-white font-semibold "} hover:text-footer hover:font-bold p-5 hover:scale-110 md:hover:font-normal md:hover:scale-0 capitalize whitespace-nowrap list-none sm:text-xl `} href={`${item.link}`}>
                    {item.title}
                  </a>
                </li>
              )
            )}
        </div>
          {/* <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose> */}
      </DialogContent>
    </Dialog>
          </div>
    </div>
  
        
        {/* </div> */}

      </nav>
      {/* {
        isOpen && <Popup  setIsOpen={setIsOpen} />
      } */}
    </header>
  );
};

export default Navbar;


export function ProfileForm({ className }) {
  return (
   <div className='h-[590px] bg-gradient-to-tl from-cyan-400 via-cyan-600 to-primary p-10'>
   
           <div className="flex flex-col lg:flex-row lg:items-center ">
             {/* Left Section - Image */}
             
             <div className="hidden lg:block  h-full lg:w-1/2 relative overflow-hidden">
               <Image
                 height={1000}
                 width={1000}
                 src="/assets/images/appointment.jpg" 
                 alt="Appointment" 
                 className="object-cover rounded-2xl h-full w-full"
               />
               {/* Optional overlay for better text visibility */}
               <div className="absolute rounded-2xl inset-0 bg-gradient-to-t from-black/50 to-transparent" />
             </div>
   
             {/* Right Section - Form */}
             <div className="lg:w-1/2  px-8 overflow-y-auto">
               {/* Close Button */}
               {/* Form Content */}
               <div className="max-w-md mx-auto">
                <div className='flex justify-between'>

                 <h2 className="text-2xl font-bold text-gray-900 mb-10">Book Appointment</h2>
                 <DrawerClose className='text-end w-fit flex justify-end' asChild>
            <Button className='bg-primary hover:bg-cyan-900 hover:text-white text-white text-xl ' variant="outline">Cancel</Button>
          </DrawerClose>
                </div>
                 
                 <form className="space-y-4">
                   <div className="space-y-1">
                     <label htmlFor="name" className="text-sm font-medium text-white">Full Name</label>
                     <input
                       id="name"
                       type="text"
                       className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors placeholder:text-gray-600"
                       placeholder="Enter your name"
                     />
                   </div>
   
                   <div className="space-y-1 flex gap-2 items-center justify-center">
                    <div>

                     <label htmlFor="phone" className="text-sm font-medium text-white">Phone Number</label>
                     <input
                       id="phone"
                       type="tel"
                       className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors placeholder:text-gray-600"
                       placeholder="+977-980123987"
                       />
                       </div>
                       <div>

                     <label htmlFor="phone" className="text-sm font-medium text-white">Address</label>
                     <input
                       id="phone"
                       type="tel"
                       className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors placeholder:text-gray-600"
                       placeholder=""
                       />
                       </div>
                   </div>
   
                   <div className="space-y-1">
                     <label htmlFor="email" className="text-sm font-medium text-white">Email Address</label>
                     <input
                       id="email"
                       type="email"
                       className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors placeholder:text-gray-600"
                       placeholder="john@example.com"
                     />
                   </div>
   
                   <div className="space-y-1 gap-2 flex justify-center items-end">
                    <div className=''> 

                     <label htmlFor="date" className="text-sm font-medium text-white">Preferred Date</label>
                     <input
                       id="date"
                       type="date"
                       className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors placeholder:text-gray-600"
                       />
                       </div>
                   
   
                   <div className="space-y-1">
                     <label htmlFor="category" className="text-sm font-medium text-white">Category</label>
                     <select 
                       id="category"
                       className="w-full p-[12px] rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                     >
         placeholder:text-gray-600               <option value="" disabled selected>Select a category</option>
                       <option value="consultation">Consultation</option>
                       <option value="checkup">Check-up</option>
                       <option value="followup">Follow-up</option>
                       <option value="treatment">Treatment</option>
                     </select>
                   </div>
                   </div>

   
                   <button
                     type="submit"
                     className="w-full bg-purple-600 text-white py-2.5 px-4 rounded-lg hover:bg-purple-700 focus:ring-4 focus:ring-purple-500/50 transition-colors mt-6"
                   >
                     Book Appointment
                   </button>
                 </form>
               </div>
             </div>
           </div>
   </div>

  )
}