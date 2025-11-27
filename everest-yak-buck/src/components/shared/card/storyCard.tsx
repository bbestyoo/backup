import Heading from "../heading/heading";

const StoryCard = (props: any) => {
  return (
    <>
      <div
        className={`w-full h-[550px] flex ${
          props.i === 1 && "flex-row-reverse"
        } gap-8 items-center`}
      >
        <div className="w-1/2">
          <Heading
            display="flex"
            firstHeading={props.firstHeading}
            secondHeading={props.secondHeading}
            firstTextSize="text-2xl"
            secondTextSize="text-4xl"
            flexColType={`${props.i === 0 ? "flex-col" : "flex-col-reverse"}`}
          />
          <p className="text-center">{props.paragraph}</p>
        </div>
        <div className="w-1/2">
          <img
            className="w-full h-[550px] object-contain"
            src={props.storyImg}
            alt="story-img"
          />
        </div>
      </div>
    </>
  );
};

export default StoryCard;
