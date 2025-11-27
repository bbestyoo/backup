
import Image from 'next/image'
export default function Aboutmesection() {

    const aboutmeItems = [
        {
          title: "Confidentiality",
          desc: "Clients can trust that their privacy will be respected and protected and confidential at all cost.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"/><path fill="currentColor" d="M12 2v6.5a1.5 1.5 0 0 0 1.356 1.493L13.5 10H20v1.758a4.5 4.5 0 0 0-6.93 2.945a3 3 0 0 0-1.063 2.086L12 17v4q.002.422.11.81l.06.19H6a2 2 0 0 1-1.995-1.85L4 20V4a2 2 0 0 1 1.85-1.995L6 2zm5.5 11a2.5 2.5 0 0 1 2.495 2.336L20 15.5v.5a1 1 0 0 1 .993.883L21 17v4a1 1 0 0 1-.883.993L20 22h-5a1 1 0 0 1-.993-.883L14 21v-4a1 1 0 0 1 .883-.993L15 16v-.5a2.5 2.5 0 0 1 2.5-2.5m0 2a.5.5 0 0 0-.5.5v.5h1v-.5a.5.5 0 0 0-.5-.5M14 2.043a2 2 0 0 1 .877.43l.123.113L19.414 7a2 2 0 0 1 .502.84l.04.16H14z"/></g></svg>
        },
        {
          title: "Experience",
          desc: "5+ year of experience in understanding human behavior, emotions, and mental health.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6 22h15v-2H6.012C5.55 19.988 5 19.805 5 19s.55-.988 1.012-1H21V4c0-1.103-.897-2-2-2H6c-1.206 0-3 .799-3 3v14c0 2.201 1.794 3 3 3M5 8V5c0-.805.55-.988 1-1h13v12H5z"/><path fill="currentColor" d="M8 6h9v2H8z"/></svg>
        },
        {
          title: "Supportive Environment",
          desc: "Clients are supported to express their feeling, thoughts and experiences with out hesitation.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M9.335 11.502h2.17a4.5 4.5 0 0 1 4.5 4.5H9.004v1h8v-1a5.6 5.6 0 0 0-.885-3h2.886a5 5 0 0 1 4.516 2.852c-2.365 3.12-6.194 5.149-10.516 5.149c-2.761 0-5.1-.59-7-1.625v-9.304a6.97 6.97 0 0 1 3.33 1.428m-5.33-2.5a1 1 0 0 1 .993.884l.007.116v9a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm9.646-5.424l.354.354l.353-.354a2.5 2.5 0 0 1 3.536 3.536l-3.89 3.889l-3.888-3.89a2.5 2.5 0 1 1 3.535-3.535"/></svg>
        },
        {
          title: "Personalized Sessions",
          desc: "Every clients are treated in unique way according to  their goals, need and preferences.",
          icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512"><path fill="currentColor" d="M332.64 64.58C313.18 43.57 286 32 256 32c-30.16 0-57.43 11.5-76.8 32.38c-19.58 21.11-29.12 49.8-26.88 80.78C156.76 206.28 203.27 256 256 256s99.16-49.71 103.67-110.82c2.27-30.7-7.33-59.33-27.03-80.6M432 480H80a31 31 0 0 1-24.2-11.13c-6.5-7.77-9.12-18.38-7.18-29.11C57.06 392.94 83.4 353.61 124.8 326c36.78-24.51 83.37-38 131.2-38s94.42 13.5 131.2 38c41.4 27.6 67.74 66.93 76.18 113.75c1.94 10.73-.68 21.34-7.18 29.11A31 31 0 0 1 432 480"/></svg>

        },
      ];

    return (
      <div  className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 py-10">
         <div className="w-5/6 sm:w-4/6 lg:w-3/6 my-5 flex items-center relative mx-auto">
      <div className="hidden md:absolute left-0 z-20 h-full w-[40%] bg-gradient-to-r from-white to-transparent">
      </div>
      <div className="hidden md:absolute right-0 z-20 h-full w-[40%] bg-gradient-to-l from-white to-transparent">
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%] right-0  bg-primary w-4 h-4 rounded-full"></div></div>
      <div className="flex items-center px-4 py-1 border-primary rounded-3xl border-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#007ba7" d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"/></svg>
      <p className="text-xl text-footer whitespace-nowrap">
Your concerns
      </p>
      </div>
      <div className="h-[2.5px] w-full rounded-l-full bg-primary relative"><div className="absolute top-[50%] -translate-y-[50%]  bg-primary w-4 h-4 rounded-full"></div></div>

      </div>
        <h1 className="text-2xl mb-2 sm:mb-5 sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center sm:text-center"> Why choose me?</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-10">
          {aboutmeItems.map((item, index) => (
            <div  
              key={index}
              className="flex flex-col justify-center items-center border border-secondary-100 rounded-2xl hover:shadow-lg  p-4 cursor-pointer"
            >
              <div className="flex justify-center items-center border-2 border-black rounded-full bg-white p-3 h-14 w-14">
                <div>{item?.icon}
                  </div>
              </div>
              <h1 className="flex justify-center items-center py-3 font-semibold text-xl text-footer lg:whitespace-nowrap">{item?.title}</h1>
              <p className="flex text-gray-600 justify-center text-md items-center text-center"> {item?.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  