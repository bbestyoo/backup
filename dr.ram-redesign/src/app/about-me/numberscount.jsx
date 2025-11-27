import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

export default function NumbersCount() {
  const { ref, inView } = useInView({
    triggerOnce: false, // Trigger the counter only once
    threshold: 0.3, // 50% of the element needs to be in view
  });
  return (
    <>
      <div ref={ref} className="h-full md:h-[60vh] lg:h-full xl:h-screen my-5 px-8 bg-sky-50">
        <div className="grid grid-cols-1 md:grid md:grid-cols-2  lg:items-center gap-3  h-full md:h-[60vh] lg:h-screen ">
          <div>
            <p className="text-heading md:text-primary uppercase ">together</p>
            <p className="text-xl font-bold mb-7">we can find clarity</p>
            <span>
              <p className="text-md leading-tight">
                I&apos;m here to offer you a safe and supportive space where you
                can explore your thoughts, feel ings, and experiences without
                judgment
              </p>
            </span>
          </div>
          <div className=" h-full sm:h-fit md:h-[60vh] lg:h-[100%] relative">
            <Image
              className="hidden sm:block h-full md:w-full"
              height={800}
              width={800}
              src={"/assets/images/holdinghands.jpg"}
              alt=""
            />
            <div className="h-[60vh] lg:h-full w-full bg-primary hidden sm:block sm:absolute sm:top-0 sm:left-0 opacity-70 z-10"></div>
            <div className="static sm:absolute z-20 sm:top-[50%] sm:left-[50%] sm:-translate-x-[50%] sm:-translate-y-[50%] sm:grid sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-16 sm:gap-y-10">
              <div className="w-fit ">
                <div className=" relative h-20 w-20  lg:h-36 lg:w-36 text-center border-2 border-black sm:border-white rounded-full p-10 lg:p-[49px] mb-3 text-3xl text-white">
                  <div className="absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]">
                    {" "}
                    {inView && (
                      <CountUp
                        start={0}
                        end={1000}
                        duration={3}
                        className="text-xl lg:text-3xl text-black sm:text-white"
                      />
                    )}
                  </div>
                </div>
                <p className="text-black whitespace-nowrap md:whitespace-normal  lg:whitespace-nowrap sm:text-white text-cesmer capitalize">
                  years of experience
                </p>
              </div>
              <div className="w-fit ">
                <div className=" relative h-20 w-20  lg:h-36 lg:w-36 text-center border-2 border-black sm:border-white rounded-full p-10 lg:p-[49px] mb-3 text-3xl text-white">
                  <div className="absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]">
                    {" "}
                    {inView && (
                      <CountUp
                        start={0}
                        end={700}
                        duration={3}
                        className="text-xl lg:text-3xl text-black sm:text-white"
                      />
                    )}
                  </div>
                </div>
                <p className="whitespace-nowrap md:whitespace-normal lg:whitespace-nowrap text-black sm:text-white text-center capitalize">
                  clients in family
                </p>
              </div>
              <div className="w-fit ">
                <div className=" relative h-20 w-20  lg:h-36 lg:w-36 text-center border-2 border-black sm:border-white rounded-full p-10 lg:p-[49px] mb-3 text-3xl text-white">
                  <div className="absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]">
                    {" "}
                    {inView && (
                      <CountUp
                        start={0}
                        end={900}
                        duration={3}
                        className="text-xl lg:text-3xl text-black sm:text-white"
                      />
                    )}
                  </div>
                </div>
                <p className="whitespace-nowrap md:whitespace-normal lg:whitespace-nowrap text-black sm:text-white text-center capitalize">
                  seminar conducted
                </p>
              </div>
              <div className="w-fit ">
                <div className=" relative h-20 w-20  lg:h-36 lg:w-36 text-center border-2 border-black sm:border-white rounded-full p-10 lg:p-[49px] mb-3 text-3xl text-white">
                  <div className="absolute top-[50%] -translate-y-[50%] left-[50%] -translate-x-[50%]">
                    {" "}
                    {inView && (
                      <CountUp
                        start={0}
                        end={1000}
                        duration={3}
                        className="text-xl lg:text-3xl text-black sm:text-white"
                      />
                    )}
                  </div>
                </div>
                <p className="whitespace-nowrap md:whitespace-normal lg:whitespace-nowrap text-black sm:text-white text-center capitalize">
                  treated patients
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
