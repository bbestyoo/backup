function Story() {
    return (
      <div>
          <div className='aboutus-story mt-10'>
  
              <div className='bg-[#FBD2AC] grid grid-cols-3 rounded-2xl h-[450px] w-full overflow-hidden'>
                  <div className='col-span-1 px-5 py-8 flex flex-col items-center justify-center'>
                      <p className='text-subtitle font-subtitle capitalize text-3xl mb-5 text-center'>our story</p>
                      <p className='text-md text-center'>It all began with a simple idea—bringing warmth and sweetness to the cold Himalayan air. A husband and wife, both food lovers and adventurers, realized that the flavors of their homeland could be reimagined in a way never seen before.</p>
  
                  </div>
                  <div className=' group col-span-1 cursor-pointer overflow-hidden'>
                      <img className='object-cover object-top h-[450px] w-full' height={400} width={400} alt='asdasd' src={"/aboutus/ceo2.jpg"} />
  
                      <div className='relative bg-transparent -translate-y-[25%] group-hover:-translate-y-[100%] duration-300 p-3 '>
                      <div className='absolute bottom-0 left-0 w-full h-full bg-black opacity-50  '>
                      </div>
                          <p className='text-white relative z-30'>Nima Sherpa, driven by a love for both adventure and sweet treats, leads the brand development and marketing of Yak Donut. With a keen eye for business and a deep connection to the Himalayan community, they focus on crafting delicious, high-altitude treats while creating a warm and welcoming space where travelers and locals alike can indulge in freshly made donuts.</p>
                      </div>
                  </div>
                  <div className=' group col-span-1 cursor-pointer overflow-hidden'>
                      <img className='object-cover h-[450px] w-full' height={400} width={400} alt='asdasd' src={"/aboutus/ceo1.jpg"} />
  
                      <div className='relative bg-transparent -translate-y-[25%] group-hover:-translate-y-[100%] duration-300 p-3 '>
                      <div className='absolute bottom-0 left-0 w-full h-full bg-black opacity-50'>
                      </div>
                          <p className='text-white relative z-30'>Tenzing Sherpa, fueled by a passion for baking and entrepreneurship, leads the brand development and marketing of Yak Donut. Combining business expertise with a love for crafting delicious treats, he is dedicated to making Yak Donut a go-to spot for travelers and locals alike. His vision is to bring joy through freshly made, high-altitude donuts  in the heart of the Himalayas.</p>
                      </div>
                  </div>
  
              </div>
              
          </div>
      </div>
    )
  }
  
  export default Story