function Form() {
  return (
    <div className="wrapper form-section bg-home  bg-center w-full p-5 sm:px-10 md:px-20 md:py-20 h-full md:h-screen">
      <div className="grid grid-cols-1  md:grid md:grid-cols-2 gap-3 items-center">
        <div className="col-span-1">
          <p className="text-big font-fustat text-center md:text-left capitalize text-3xl  sm:text-5xl lg:text-7xl mb-5">
            have question or 
            want to know 
            more
          </p>
          <p className="text-md text-center md:text-left text-title">
            Feel free to reach out- we would love to <br /> hear from you!
          </p>
          <div className="pre-footer flex justify-center md:mx-0 mx-auto w-fit gap-2 my-5 text-white">
            <div className="rounded-full  p-2">
              <img className="text-red-300 bg-title rounded-full p-2"  width={40} src={"/homepage/form/phone.svg"} alt="" />
            </div>
            <div className="rounded-full p-2">
              <img
              className="text-red-300 bg-title rounded-full p-2"
                width={40}
                src={"/homepage/form/email.svg"}
                alt=""
              />
            </div>
            <div className="rounded-full  p-2 ">
              <img className="text-red-300 bg-title rounded-full p-2" width={40} src={"/homepage/form/dot.svg"} alt="" />
            </div>
          </div>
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
                className=" rounded-3xl text-black bg-big px-9 py-3 "
                type="submit"
                value={"Submit"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;
