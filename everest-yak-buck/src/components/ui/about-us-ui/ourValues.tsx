import { OurValuesData } from "../../../db/mockData";
import OurValuesCard from "../../shared/card/ourValuesCard";
import Heading from "../../shared/heading/heading";

const OurValues = () => {
  return (
    <>
    <div className="wrapper flex items-center justify-center h-screen  bg-gray-100">

      <div className="w-full px-20 mb-20  ">
        <div>
          <Heading
            display="flex"
            flexColType="flex-col"
            firstHeading="Our"
            secondHeading="Values"
            firstTextSize="text-2xl"
            secondTextSize="text-4xl"
          />
        </div>
        <div className="grid grid-cols-4 gap-10 text-ternary">
          {OurValuesData.map((key, index) => (
            <div key={index} className="col-span-1">
              <OurValuesCard
                icon={key.icon}
                title={key.title}
                desc={key.desc}
              />
            </div>
          ))}
        </div>
      </div>
    </div>

    </>
  );
};

export default OurValues;
