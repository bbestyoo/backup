import BottomCurl from '../common/bottom-curl';


function Contactus() {
  return (
    <div>
        <div className='contact-us'>
            <div className='w-[100%] h-full relative'>
            <video 
        className="w-[100vw]"
        autoPlay 
        loop 
        muted
        >
        <source src="/contactus/contact.mov" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
            <BottomCurl />
            <div className='bg-black absolute top-0 left-0 z-20 w-[100vw] h-full opacity-70'>
            </div>
            </div>
        </div>
        <div className=' absolute top-[50%]  left-[50%] -translate-x-[50%] z-30'>
        <div className='grid grid-cols-2 gap-10 items-center w-[80vw]'>
        <div className='col-span-1'>
            <p className='text-white font-title text-4xl mb-5'>have question or <br />want to know <br />more</p>
            <p className='text-md text-white'>Feel free to reach out- we would love to <br /> hear from you!</p>
        </div>
        <div className='col-span-1'>
            <div className='flex  gap-5 mb-5 w-full'>
                <input className='p-3 w-1/2 text-sm border border-white rounded-xl text-white placeholder:text-white focus:outline-none  focus:border-white' type="text" name="first name" placeholder='First Name*' id="" />
                <input className='p-3 w-1/2 text-sm border border-white rounded-xl text-white placeholder:text-white focus:outline-none  focus:border-white' type="text" name="last name" placeholder='Last Name*' id="" />
            </div>
            <div className='flex  gap-5 mb-5 w-full'>
                <input className='p-3 w-1/2 text-sm border border-white rounded-xl text-white placeholder:text-white focus:outline-none  focus:border-white' type="text" name="first name" placeholder='Email address*' id="" />
                <input className='p-3 w-1/2 text-sm border border-white rounded-xl text-white placeholder:text-white focus:outline-none  focus:border-white' type="text" name="last name" placeholder='Phone Number*' id="" />
            </div>
            <div className='mb-5 w-full'>
                <textarea className='p-3 text-sm h-20 text-start border border-white rounded-2xl w-full text-white placeholder:text-white focus:outline-none  focus:border-white' name="message" placeholder='Message*' id="" ></textarea>
            </div>
            <div className='flex justify-center'>
                <input className='rounded-3xl text-white bg-gradient-to-r from-button1 to-button2 px-7 cursor-pointer py-2' type="submit" value={"Submit"}/>
            </div>

        </div>
        </div>

        </div>
        <div className='flex items-center justify-center h-screen'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11767.152032925253!2d86.70905023620008!3d27.81204345265966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e908ea1c516e9b%3A0x7cadd8eabc521090!2sNamche%20Bazar%2C%20Namche%2056000!5e0!3m2!1sen!2snp!4v1740115906521!5m2!1sen!2snp" width="1000" height="450"  loading="lazy" ></iframe>
        </div>
    </div>
  )
}

export default Contactus