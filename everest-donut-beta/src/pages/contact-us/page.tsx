import { Helmet } from "react-helmet";

export default function Contactus (){

    return ( 
         <div className="wrapper bg-[#3E2723] ">
          <div className="react-helmet">
          <Helmet>
                        <title>Contact-us | Yak-Donut Nestled in Namche Bazaar</title>
                        <meta
                          name="description"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta
                          property="og:title"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta
                          property="og:description"
                          content="Yak-Donut Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices."
                        />
                        <meta property="og:image" content="/og/home.png" />
                        <meta
                          property="og:image:alt"
                          content="Dangi Group - leading diversified conglomerate in Nepal"
                        />
                        <meta property="og:image:width" content="1200" />
                        <meta property="og:image:height" content="630" />
                        <meta property="og:type" content="website" />
                        <meta property="og:url" content="https://dangigroup.vercel.app/" />
                        <meta
                          name="keywords"
                          content="Dangi Group, Leading Company in Nepal, Innovation, Industries, Home"
                        />
                        <meta name="author" content="Dangi Group" />
                        <meta property="twitter:card" content="summary_large_image" />
                        <meta
                          property="twitter:title"
                          content="Dangi Group | Leading Industries in Nepal"
                        />
                        <meta
                          property="twitter:description"
                          content="Dangi Group is the top leading company in Nepal, offering exceptional services and products across various industries."
                        />
                        <meta property="twitter:image" content="/og/home.png" />
                        <link rel="canonical" href="https://dangigroup.vercel.app/" />
                      </Helmet>
          </div>
            <div className="contact-us md:py-20 h-full sm:pt-20 pt-28 p-5 sm:p-10 md:px-20">
                <div className="grid md:grid-cols-2 items-center ">
                    <div>
                        <p className="text-5xl md:text-7xl lg:text-8xl  xl:text-9xl text-center md:text-left text-big  font-fustat uppercase ">grab a bite on the go</p>

                    </div>
                    <div className= "mt-5 sm:mt-10 flex flex-col gap-10">
                        <div>
                        <p className="text-3xl font-fustat capitalize text-title text-center">get in touch with us</p>
                       
                        </div>
                        <div className="col-span-1">
          <div className="flex  gap-5 mb-5 w-full">
            <input
              className="placeholder:text-[#c99289] text-[#c99289]  p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
              type="text"
              name="first name"
              placeholder="First Name*"
              id=""
            />
            <input
              className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
              type="text"
              name="last name"
              placeholder="Last Name*"
              id=""
            />
          </div>
          <div className="flex  gap-5 mb-5 w-full">
            <input
              className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
              type="text"
              name="first name"
              placeholder="Email address*"
              id=""
            />
           <input
              className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
              type="text"
              name="last name"
              placeholder="Phone Number*"
              id=""
            />
          </div>
          <div className="mb-5 w-full">
            <textarea
              className="placeholder:text-[#c99289] text-[#c99289] p-4 text-md h-32 text-start border border-[#7d5048] rounded-2xl w-full focus:outline-none focus:ring-amber-600 focus:ring-2"
              name="message"
              placeholder="Message*"
              id=""
            ></textarea>
          </div>
          <div className="flex justify-center  cursor-pointer">
            <div className="relative bg-gradient-to-r from-button1 to-button2 rounded-3xl overflow-hidden group ">
              <div className="translate-y-12 group-hover:scale-125 scale-100 group-hover:-translate-y-12 transition-all duration-500 delay-200 ease-in">
                <div className=" absolute top-0 left-[50%] -translate-x-[50%] h-32 w-32  rounded-full bg-transparent  border-[#FBACD2] border-8 flex items-center justify-center opacity-80">
                  <div className=" bg-transparent h-28 w-28 border-8 border-[#7C614E] rounded-full  opacity-80"></div>
                </div>
              </div>

              <input
                className=" rounded-3xl text-black uppercase font-semibold bg-big px-9 py-3 "
                type="submit"
                value={"Submit"}
              />
            </div>
          </div>
        </div>
                    </div>

                </div>
            </div>
         </div>
    )
}