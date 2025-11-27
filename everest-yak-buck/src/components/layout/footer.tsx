const Footer = () => {

  const text = "yakbuck"
  return (
    <>
      <div className="pt-10 md:pt-20 pb-3 font-ursb bg-bg text-button flex flex-col justify-between -mt-2 overflow-hidden">
        <div className="w-full px-5 sm:px-10 lg:px-20 xl:px-28 mx-auto -mt-2 md:flex md:flex-row md:justify-between flex flex-col  md:gap-0 gap-5 sm:gap-10 ">
          <div className="sm:flex sm:flex-row sm:gap-0 gap-5  flex flex-col sm:justify-between  w-full">
          <div className="w-full flex flex-col sm:items-start items-center">
            <h3 className="text-xl sm:text-2xl ">Contact</h3>
            <div className="my-3 sm:my-4 flex gap-2 sm:gap-3 items-center">
              <img src="/telephone-icon.svg" alt="telephone-icon" />
              <h4 className="text-md sm:text-lg">+977 123-456-789</h4>
            </div>
            <div className="flex gap-2  sm:gap-3 items-center ">
              <img src="/mail-icon.svg" alt="mail-icon"/>
              <p className="text-md text-button sm:text-lg">info@yakBuckCoffee.com</p>
            </div>
          </div>
          <div className=" w-full text-center sm:text-end block md:hidden">
            <h3 className="text-xl whitespace-nowrap">Follow us</h3>
            <div className="flex gap-4 mt-3 sm:mt-4   justify-center sm:justify-end">
              <img className="text-white " src="/instagram-icon.svg" alt="instagram" />
              <img className="text-white " src="facebook-icon.svg" alt="facebook" />
            </div>
          </div>
          </div>
          {/* <div className="flex flex-col w-full justify-center items-center ">
            <div className="text-center mb-5">
              <h4>Namche Bazar, Solukhumbu</h4>
              <h5>Nepal</h5>
            </div>
            <img src="./homepage/logo-img.svg" alt="yackbuck-logo" />
          </div> */}
          <div className="hidden md:block w-full text-start sm:text-end">
            <h3 className="text-2xl">Follow us</h3>
            <div className="flex gap-4 mt-4 justify-start sm:justify-end">
              <img className="text-white " src="/instagram-icon.svg" alt="instagram" />
              <img className="text-white " src="facebook-icon.svg" alt="facebook" />
            </div>
          </div>
        </div>
        {/* <img
          className="w-full mx-auto"
          src="/footer-mountain.svg"
          alt="footer-mountain"
        /> */}
      
        <div className="w-full border-t border-new border-b mt-3  px-5 sm:px-10 lg:px-20 xl:px-28 py-5 flex flex-col gap-2 md:gap-0 md:flex-row md:flex md:justify-between text-sm">
          <p className="text-button w-full md:text-left text-center">
            &copy; 2025 Yak Buck Coffee.All rignts reserved
          </p>
          <div className="flex justify-center gap-1 w-full md:flex  md:justify-end ">
            <p>Designed and developed by</p>
            <img src="/webX-logo.svg" alt="webX" />
          </div>
        </div>
        <p className="text-[20vw]  translate-y-[40%] text-bg leading-[90%] text-center uppercase">
          {
            Array.from(text).map((el,i)=>{
              return (
                <span className="hover:-translate-y-[25%] text-new transition-transform font-ursb duration-200 inline-block cursor-pointer" key={i}>{el}</span>
              )
            })
        }
        </p>
      </div>
    </>
  );
};

export default Footer;
