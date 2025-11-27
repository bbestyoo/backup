import Button from "../button/button";
import Heading from "../heading/heading";

const VentureCard = (props: any) => {
  return (
    <>
      <div
        className={`w-full h-[550px] flex ${
          props.i === 0 && "flex-row-reverse"
        } gap-8 items-center`}
      >
        <div className="w-1/2">
          <Heading
            display="flex"
            firstHeading={props.firstHeading}
            flexColType={`flex-col`}
            firstTextSize="text-4xl"
          />
          <p className="text-center">{props.paragraph}</p>
          <div>
            <div className="grid grid-cols-2 my-10 gap-y-10">
              {props.features.map((k: any, ind: any) => (
                <div key={ind} className="flex items-center col-span-1">
                  <img src="./our-venture/arrow-left.svg" alt="" />
                  <h4>{k}</h4>
                </div>
              ))}
            </div>
            <div className="w-full flex justify-center">
              <Button
                bgColor="bg-[#0B5B32]"
                buttonText="Visit our site"
                hoverColor={"hover:bg-[#0D713D]"}
              />
            </div>
          </div>
        </div>
        <div className="w-1/2">
          <img
            className="w-full h-[550px] object-container"
            src={props.ventureImg}
            alt="story-img"
          />
        </div>
      </div>
    </>
  );
};

export default VentureCard;
