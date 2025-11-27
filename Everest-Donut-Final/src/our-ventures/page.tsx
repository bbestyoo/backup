function Ventures() {
  return (
    <div>
      <div className="h-full">
        <img
          className="w-[100vw] object-cover object-top h-[600px] mt-10"
          height={1000}
          width={1000}
          src={"/ventures/mountains.jpg"}
          alt=""
        />
        <div className="px-32">
          <div className="h-screen">

          <h1 className="text-title font-title text-5xl text-center my-20">
            Discover Our Himalayan Ventures
          </h1>
          <div className="w-full grid grid-cols-3 items-center gap-10   ">
            <div className="col-span-1">
              <img
                className=" object-contain h-[50vh]"
                src={"/ventures/img1.png"}
                alt=""
              />
            </div>
            <div className="px-5 col-span-2">
              <p className="text-subtitle font-subtitle text-2xl mb-5 text-center">
                Yak Buck <br /> A Taste of the Himalayas
              </p>
              <p className="text-md mb-5 text-center">
                Nestled in the breathtaking heights of Namche Bazaar, Yak Buck
                Coffee is more than just a café—it&apos;s an experience that
                captures the spirit of the Himalayas in every sip.
              </p>
              <ul className="list-disc text-center flex flex-col items-start  px-0">
                <li className="marker:text-title  text-center ml-5">
                    <div className="flex items-center gap-1">

                  <p className="text-title">Signature drinks</p>
                  <p>
                    like Namche Latte (with yak milk) and Everest Espresso.
                  </p>
                    </div>
                </li>
                <li className="marker:text-title ml-5">
                    <div className="flex items-center gap-1">

                  <p>Locally sourced</p>
                  <p className="text-title">Himalayan flavors</p>
                  <p>such as yak butter, honey, and spices.</p>
                    </div>
                </li>
                <li className="marker:text-title ml-5">
                  <div className="flex items-center gap-1">
                    <p>A warm,</p>
                  <p className="text-title">cozy café</p>
                  <p>experience designed for trekkers, adventurers, and...</p>
                    </div>
                </li>
              </ul>
              <button className="px-5 py-3 bg-orange-400 text-white flex items-center justify-center text-center rounded-3xl capitalize gap-5 mt-5 mx-auto"><p>Visit yak buck</p>
              <img height={10} width={10} src={"/ventures/arrow.png"} alt="asd"/></button>
            </div>
          </div>
          </div>

          <div className="w-full grid grid-cols-3  gap-10 h-[80vh]">
            <div className="col-span-2 px-5">
              <p className="text-subtitle font-subtitle text-2xl mb-5 text-center">
              Everest Yak <br />Treasures from the Himalayas

              </p>
              <p className="text-md mb-5 text-center">
              For those who journey to the roof of the world, Everest Yak offers a collection of handpicked souvenirs and keepsakes that capture the spirit of the Himalayas. Whether you&apos;re a tourist, trekker, or mountaineer, our carefully curated gifts let you take a piece of the mountains home.
              </p>
              <ul className="list-disc text-center flex flex-col items-start  px-0">
                <li className="marker:text-title  text-center ml-5">
                    <div className="flex items-center gap-1">
                     
                  <p className="text-title">Yak Wool Products</p>
                  <p>
                  to Stay warm with high-quality yak wool products
                  </p>
                    </div>
                </li>
                <li className="marker:text-title ml-5">
                    <div className="flex items-center gap-1">

                  <p className="text-title">Trekker&apos;s essentials</p>
                  <p> ensure you&apos;re prepared for every trail.</p>
                    </div>
                </li>
                <li className="marker:text-title ml-5">
                  <div className="flex items-center gap-1">
                    <p>Discover the beauty of</p>
                  <p className="text-title">local art & crafts,</p>
                  <p>handcrafted treasures that ref</p>
                    </div>
                </li>
              </ul>
              <button className="px-5 py-3 bg-orange-300 text-white flex items-center justify-center text-center rounded-3xl capitalize gap-5 mt-5 mx-auto"><p>Visit yak buck</p>
              <img height={10} width={10} src={"/ventures/arrow.png"} alt="asd"/></button>
            </div>  
            <div className="col-span-1">
            <figure className="relative p-8">
              <img
                src="/ventures/everestyak.png "
                className="w-[70vh]"
                alt="Yak logo"
              />
              <img
                src="/ventures/border.svg"
                className="top-0 left-0 absolute animate-spin "
                alt="Circle animation"
              />
            </figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ventures;
