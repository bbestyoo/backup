const OurTeamCard = (props: any) => {
  return (
    <>
      <div className="bg-[#084525] cursor-pointer hover:bg-green-800  relative  h-[500px] w-[220px] rounded-[2000px] py-2  p-1 overflow-hidden group">
        <div className="group-hover:hidden w-5/6 mx-auto absolute top-12 left-1/2 -translate-x-1/2">
          <h3 className="text-xl  text-green-300 text-center">{props.memberName}</h3>
          <h4 className="text-base  text-center text-gray-200">
            {props.position}
          </h4>
        </div>
        <div className="hidden  group-hover:block w-5/6 mx-auto absolute bottom-12 left-1/2 -translate-x-1/2">
          <h3 className="group-hover:text-white text-xl text-green-300 text-center">{props.memberName}</h3>
          <h4 className=" text-base text-center text-gray-200">
            {props.position}
          </h4>
        </div>
        <div>
          <img
            className="w-[40vh] h-[40vh] group-hover:translate-y-0 transition-all duration-400 ease-in translate-y-[100%] rounded-full object-cover"
            src={props.memberImg}
            alt="Team-image"
          />
        </div>
      </div>
    </>
  );
};

export default OurTeamCard;
