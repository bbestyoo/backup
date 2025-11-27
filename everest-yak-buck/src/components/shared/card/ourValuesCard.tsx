const OurValuesCard = (props: any) => {
  return (
    <>
    <div className="">

      <div className="flex flex-col cursor-pointer hover:bg-green-200 px-3 py-3 items-center gap-4 hover:scale-105 w-full rounded-2xl">
        <img className="w-10 h-10" src={props.icon} alt="our-values-icon" />
        <h2 className="text-2xl whitespace-nowrap">{props.title}</h2>
        <p className=" text-sm text-center w-full">{props.desc}</p>
      </div>
    </div>

    </>
  );
};

export default OurValuesCard;
