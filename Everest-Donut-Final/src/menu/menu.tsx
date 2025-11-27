function SecondMenu() {
  return (
    <div className='relative z-20 bg-white py-20'>
            <div className='flex items-center justify-center gap-10 mb-10'>
                <p onClick={() => document.getElementById("customer-favorite")?.scrollIntoView({ behavior: "smooth" })}
 className='font-subtitle cursor-pointer '>Customer Favorite</p>
                <p onClick={() => document.getElementById("daily-items")?.scrollIntoView({ behavior: "smooth" })}
 className='font-subtitle cursor-pointer '>Daily Items</p>
                <p onClick={() => document.getElementById("speciality")?.scrollIntoView({ behavior: "smooth" })}
 className='font-subtitle cursor-pointer '>Speciality</p>
            </div>
        <div id="customer-favorite" className=' pl-4'>
            <div className='text-subtitle font-title uppercase text-3xl text-center mb-10'>Customer Favorite</div>
            <div className='flex flex-wrap gap-y-10 gap-[13%] justify-center   items-center  relative'>
            {/* <img className='absolute top-8 left-[20%] h-[1050px]'  height={1500} width={700} src="/menu/items/groupline1.png" alt=""/>     */}
            <img className='absolute top-1 right-1'  height={200} width={200} src="/menu/items/ghost.png" alt=""/>    
            <img className='absolute top-[50%] left-1'  height={200} width={200} src="/menu/items/ghost.png" alt=""/>    
            <img className='absolute bottom-1 left-1'  height={200} width={200} src="/menu/items/strawberry.png" alt=""/>    
                    <div className='relative'>
                <img className='h-[45vh] w-[20vw]'  height={100} width={100} src="/menu/items/plate.png" alt=""/>
                <img className=' h-[23vh]  absolute top-0 translate-y-[50%] left-0 translate-x-1/2
                 w-[10vw] '  height={100} width={100} src="/menu/strawberryDonut.png" alt=""/>
                 <div className=' h-fit w-[20vw]  flex justify-end items-center rounded-2xl p-4 '>
                            <div className='w-[80%] '>
                                <p className='font-subtitle text-black text-sm '>Snowy Coconut Dream
                                </p>
                                <p className='text-black text-start'>$2.50</p>
                            </div>
                        </div>
                    </div>
                    <div className='relative'>
                <img className='h-[45vh] w-[20vw]'  height={100} width={100} src="/menu/items/plate.png" alt=""/>
                <img className=' h-[23vh]  absolute top-0 translate-y-[50%] left-0 translate-x-1/2
                 w-[10vw] '  height={100} width={100} src="/menu/strawberryDonut.png" alt=""/>
                 <div className=' h-fit w-[20vw]  flex justify-end items-center rounded-2xl p-4 '>
                            <div className='w-[80%] '>
                                <p className='font-subtitle text-black text-sm '>Snowy Coconut Dream
                                </p>
                                <p className='text-black text-start'>$2.50</p>
                            </div>
                        </div>
                    </div>
                    <div className='relative'>
                <img className='h-[45vh] w-[20vw]'  height={100} width={100} src="/menu/items/plate.png" alt=""/>
                <img className=' h-[23vh]  absolute top-0 translate-y-[50%] left-0 translate-x-1/2
                 w-[10vw] '  height={100} width={100} src="/menu/strawberryDonut.png" alt=""/>
                 <div className=' h-fit w-[20vw]  flex justify-end items-center rounded-2xl p-4 '>
                            <div className='w-[80%] '>
                                <p className='font-subtitle text-black text-sm '>Snowy Coconut Dream
                                </p>
                                <p className='text-black text-start'>$2.50</p>
                            </div>
                        </div>
                    </div>
                    <div className='relative'>
                <img className='h-[45vh] w-[20vw]'  height={100} width={100} src="/menu/items/plate.png" alt=""/>
                <img className=' h-[23vh]  absolute top-0 translate-y-[50%] left-0 translate-x-1/2
                 w-[10vw] '  height={100} width={100} src="/menu/strawberryDonut.png" alt=""/>
                 <div className=' h-fit w-[20vw]  flex justify-end items-center rounded-2xl p-4 '>
                            <div className='w-[80%] '>
                                <p className='font-subtitle text-black text-sm '>Snowy Coconut Dream
                                </p>
                                <p className='text-black text-start'>$2.50</p>
                            </div>
                        </div>
                    </div>
                   
                  
            </div>
        </div>
       
       
    </div>
  )
}

export default SecondMenu