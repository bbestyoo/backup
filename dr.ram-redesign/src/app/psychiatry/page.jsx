import { FaArrowRightLong } from "react-icons/fa6";
import CaseContents from "./casestudies";

export default function Casestudies() {
  const data = [
    {
      id: 1,
      title: "Passenger",
      description:
        "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
      link: {
        link1: "Paid Media",
        link2: "Creative",
      },
    },
    {
      id: 2,
      title: "Bio Oil",
      description:
        "Reached 9.4M users and 1.4M views in a video first Brand Posting Campaign",
      link: {
        link1: "Influencer marketing",
      },
    },
    {
      id: 3,
      title: "Godiva",
      description:
        "Increased revenue by 10x with Paid Social and Search - Award winning Campaign",
      link: {
        link1: "Organic",
        link2: "Creative",
      },
    },
  ];
  return (
    <>
      <div className="px-10 pb-24">
        <p className=" font-bold leading-[1.1] text-2xl sm:text-3xl md:text-main lg:text-[45px] mb-5 md:mb-10 mt-1">
          Our Daily Psychiatry Blogs
        </p>

        <div className="flex flex-wrap gap-5 mb-12">
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[0]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[1]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[2]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[0]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[1]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[2]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[2]} />
          </div>
          <div className="h-full w-full sm:w-[47%] lg:w-[calc(33.3333%-1rem)] ">
            <CaseContents items={data[0]} />
          </div>
        </div>
        <div className="mx-auto w-fit ">
          <div className="flex  w-fit group  transition-all items-center  justify-end">
            <div className="translate-x-4 group-hover:w-10 flex-shrink-0 group-hover:h-10 group-hover:scale-100 ease-in-out transition-all scale-0 duration-300 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className="text-white" size={16} />
            </div>
            <button className="w-[205px] group-hover:w-[205px] flex-1 group-hover:translate-x-4 transition-all duration-300 py-2 ease-linear rounded-full bg-black text-white">
              View More
            </button>

            <div className=" h-10  flex-shrink-0 scale-100 group-hover:scale-0 transition-all ease-in-out duration-300 w-10 flex items-center justify-center text-white rounded-full bg-black">
              <FaArrowRightLong className="text-white" size={16} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
