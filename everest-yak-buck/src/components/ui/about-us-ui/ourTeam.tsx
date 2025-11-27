import { OurTeamData } from "../../../db/mockData";
import OurTeamCard from "../../shared/card/ourTeamCard";
import Heading from "../../shared/heading/heading";

const OurTeam = () => {
  return (
    <>
      <div className="w-9/11 h-full py-20 mx-auto mb-20">
        <Heading
          display="flex"
          firstHeading="Meet"
          secondHeading="Our Team"
          flexColType="flex-col"
          firstTextSize="text-2xl"
          secondTextSize="text-4xl"
        />

        <div className="mt-5 grid grid-cols-5 gap-15">
          {OurTeamData.map((key, index) => (
            <div
              key={index}
              className={`cols-span-1 ${index === 1 && "mt-26"}  ${
                index === 3 && "mt-12"
              } `}
            >
              <OurTeamCard
                memberName={key.memberName}
                position={key.position}
                memberImg={key.memberImg}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default OurTeam;
