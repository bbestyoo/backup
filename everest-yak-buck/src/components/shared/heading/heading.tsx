const Heading = (props: any) => {
  return (
    <>
      <div className={`${props.display} flex-col items-center`}>
        <div
          className={` ${props.display} ${props.flexColType} items-start md:gap-3`}
        >
          <h3 className={`${!props.textcolor ? "text-green-900" : "text-green-300" } font-ursb tracking-widest text-lg sm:text-xl md:${props.firstTextSize}`}>
            {props.firstHeading}
          </h3>
          <h4
            className={`${!props.textcolor ? "text-amber-900" : "text-amber-600" } tracking-widest font-bold text-xl sm:text-2xl md:${props.secondTextSize} font-ursb capitalize mb-6 whitespace-nowrap`}
          >
            {props.secondHeading}
          </h4>
        </div>
        {/* <div className={`${props.textcolor ? "border border-white" : "border border-green-900" } w-10  mt-4 mb-10 mx-auto sm:mx-0`}></div> */}
      </div>
    </>
  );
};

export default Heading;
