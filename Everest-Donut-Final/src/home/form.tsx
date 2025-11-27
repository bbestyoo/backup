
function Form() {
  return (
    <div className="wrapper form-section bg-[url('/homepage/storyBg.png')] bg-contain bg-center w-full px-32 py-20 h-screen">
        <div className='grid grid-cols-2 gap-1 items-center'>
        <div className='col-span-1'>
            <p className='text-title font-title text-4xl mb-5'>have question or <br />want to know <br />more</p>
            <p className='text-md text-gray-600'>Feel free to reach out- we would love to <br /> hear from you!</p>
        </div>
        <div className='col-span-1'>
            <div className='flex  gap-5 mb-5 w-full'>
                <input className='p-4 w-1/2 text-md border border-gray-400 rounded-xl' type="text" name="first name" placeholder='First Name*' id="" />
                <input className='p-4 w-1/2 text-md border border-gray-400 rounded-xl' type="text" name="last name" placeholder='Last Name*' id="" />
            </div>
            <div className='flex  gap-5 mb-5 w-full'>
                <input className='p-4 w-1/2 text-md border border-gray-400 rounded-xl' type="text" name="first name" placeholder='Email address*' id="" />
                <input className='p-4 w-1/2 text-md border border-gray-400 rounded-xl' type="text" name="last name" placeholder='Phone Number*' id="" />
            </div>
            <div className='mb-5 w-full'>
                <textarea className='p-4 text-md h-32 text-start border border-gray-400 rounded-2xl w-full' name="message" placeholder='Message*' id="" ></textarea>
            </div>
            <div className='flex justify-center  cursor-pointer'>
                <div className='relative bg-gradient-to-r from-button1 to-button2 rounded-3xl overflow-hidden group '>
                    <div className='translate-y-12 group-hover:scale-125 scale-100 group-hover:-translate-y-12 transition-all duration-500 delay-200 ease-in'>
                <div className=' absolute top-0 left-[50%] -translate-x-[50%] h-32 w-32  rounded-full bg-transparent  border-[#FBACD2] border-8 flex items-center justify-center opacity-80'>
                    <div className=' bg-transparent h-28 w-28 border-8 border-[#7C614E] rounded-full  opacity-80'>
                    </div>
                </div>
                    </div>
                   
                <input className=' rounded-3xl text-white px-9 py-3 ' type="submit" value={"Submit"}/>
                </div>
            </div>

        </div>
        </div>
    </div>
  )
}

export default Form