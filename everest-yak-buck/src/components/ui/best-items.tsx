

export default function BestItems() {



    return (
        <>
        <div className="wrapper bg-new ">
            <div className="grid grid-rows-2 grid-cols-5 ">
                <div className="row-start-1 row-span-2 col-span-2 col-start-1 relative">
                    <div className="absolute bottom-3 left-3 px-3">
                        <p className="text-bg text-xl font-bold capitalize mb-3 ">GInger Honey Americano</p>
                        <p className="text-gray-300">A revitalizing black coffee infused with fresh ginger and pure Himalayan honey for a warm, soothing kick.</p>
                    </div>

                    <img className="row-start-1 row-span-2 col-span-2 col-start-1 w-full h-full" src="/homepage/home-best-items/big.png" alt="" />

                </div>
                <div className="row-start-1 flex items-center justify-center w-full col-start-3  row-span-1 p-3 m-0">
                    <div>

        <p className="text-bg font-bold capitalize text-xl mb-3">everest espresso</p>
        <p className="text-gray-300">A bold and intense shot of high-altitude coffee with deep, earthy flavors.</p>
                    </div>
                </div>
                    <img className="row-start-1 col-span-1 row-span-1 w-full h-full" src="/homepage/home-best-items/img1.png" alt="" />
                <div className="row-start-1 col-span-1 flex items-center justify-center row-span-1 p-3 m-0">
                    <div>

                <p className="text-bg font-bold capitalize text-xl mb-3" >Namche Cappuccino </p>
                <p className="text-gray-300" >Smooth espresso blended with velvety Himalayan milk and topped with creamy froth.</p>
                    </div>
                </div>
                <img className="row-start-2 col-span-1 row-span-1 w-full h-full" src="/homepage/home-best-items/img2.png" alt="" />
                
                <div className="row-start-2 col-span-1 flex items-center justify-center row-span-1 p-3">
                    <div>

                <p className="text-bg font-bold capitalize text-xl mb-3">Saffron Vanilla Latte</p>
                <p className="text-gray-300">A luxurious blend of espresso, Himalayan saffron, and smooth vanilla-infused milk.</p>
                    </div>
                </div>
                    <img className="row-start-2 col-span-1 row-span-1 w-full h-full" src="/homepage/home-best-items/img3.png" alt="" />

            </div>
        </div>
        </>
    )
}