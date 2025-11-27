function List() {

    const list = [
        {
            name: "Quick Energy Boost",
            description:" Donuts provide fast energy through high carbs, perfect for a quick pick-me-up.",
            bg:"#D79C8E"
        },
        {
            name: "Good Source of Calories",
            description:"For individuals with higher energy needs, such as athletes or those recovering from illness, donuts can be a high-calorie."
        },
        {
            name: "Source of Healthy Fats",
            description:" Some donuts, particularly those made with healthier oils or incorporating nuts, may provide a moderate source of healthy fats.",
            bg:"#D79C8E"
        },
        {
            name: "Comfort Food",
            description:" For many, donuts offer emotional satisfactionacting as a comforting treat that can bring joy and improve mood"
        },
    ]
  return (
    <div className='h-full py-10 '>
        <div className='sticky top-0 w-[100vw] z-0'>
        <video 
        className="w-[100vw]"
        autoPlay 
        loop 
        muted
        >
        <source src="/aboutus/aboutus.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
        </div>
        <div className="flex justify-center items-center flex-col mt-20 bg-[url('/homepage/storyBg.png')] bg-contain bg-center relative w-full h-screen bg-white z-30">
            <h1 className='font-title text-title text-5xl mb-6'>Benefits of Donut</h1>
            <p className='text-center mb-12'>While donuts are often seen as a sweet indulgence, there are a few benefits to enjoying them in moderation</p>

            <div>
                <div>
                    {
                        list.map((el, i)=>{
                            return (
                                <div style={{ backgroundColor: (i + 1) % 2 !== 0 ? el.bg : undefined }} className={`${(i + 1) % 2 == 0 ? "bg-pink-300 text-black" : `text-white -rotate-6 bg-${el.bg}`} h-[100px] w-[350px] p-2 px-6 text-center  mb-2 rounded-3xl relative`} key={i}>
                                    <div className={`absolute h-5 w-5 bg-white rounded-full top-1/2 -translate-y-1/2 ${(i + 1) % 2 == 0 ? "left-0" :"right-0" }`}></div>
                                    <p className='text-subtitle font-subtitle text-lg text-center'>{el.name}</p>
                                    <p className=' text-sm leading-4'>{el.description}</p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default List