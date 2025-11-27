import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { CustomArrowProps } from "react-slick";


function Flavors() {

    const flavors: Flavor [] = [
        {
            name:"Snowy Coconut Dream",
            image: "/flavors/flavor6.png",
            description: "A warm donut, rolled in a blend of aromatic cinnamon and sugar, offering a comforting spiced flavor."
        },
        {
            name:"Honey Glazed Donut", 
            image:"/flavors/flavor2.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Cinnamon Sugar Donut", 
            image:"/flavors/flavor3.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Cream-filled Donut", 
            image:"/flavors/flavor4.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Glazed Milk Donut", 
            image:"/flavors/flavor5.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        },
        {
            name:"Everest Chocolate Crunch", 
            image:"/flavors/flavor1.png",
            description: "Sweet and sticky, with a golden honey glaze that perfectly complements the donut's light texture."
        }
    ]

    const settings = {
        dots: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: false,
        pauseOnHover: false,
        responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                dots: true,
              },
            },
            {
              breakpoint: 600,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
                initialSlide: 2,
              },
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
              },
            },
        ],
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
      };

      function SampleNextArrow(props: CustomArrowProps) {
        const { onClick} = props
        return <div
                className="carousel-arrow absolute p-3 md:p-5 right-0 sm:-right-[5%] top-[50%] -translate-y-[50%]  cursor-pointer rounded-full  text-center text-black "
                onClick={onClick}
            >
                <img src='/flavors/right.png'  className=" text-black text-sm md:text-xl" />
            </div>
    }
      function SamplePrevArrow(props: CustomArrowProps) {
        const { onClick} = props
        return <div
                className=" carousel-arrow absolute z-10 md:p-5  left-0 sm:-left-[5%] top-[50%] -translate-y-[50%] cursor-pointer rounded-full text-center text-black "
                onClick={onClick}
            >
                <img src='/flavors/left.png'  className=" text-black text-sm md:text-xl" />
            </div>
    }
    
  return (
    <div className='wrapper h-screen'>
        <div className="story-section bg-[url('/homepage/storyBg.png')] bg-contain bg-center w-full px-32 ">
        <h1 className='font-title text-title text-4xl text-center mb-10'>flavors we serve</h1>
        <div className=''>
        <div className=''>
            <Slider className="flavors " {...settings}>
                {
                    flavors.map((el,i)=>{
                        return <SingleFlavour el={el} key={i} />
                    })
                }
            </Slider>

        </div>
        </div>
        </div>
    </div>
  )
}

export default Flavors

interface Flavor {
    name: string,
    image: string,
    description: string,
}   
interface SingleFlavour {
   el: Flavor;
}   


function SingleFlavour({el}: SingleFlavour){
    return (
        <>
         <div  className='h-[350px] w-[310px] p-5 border border-gray-200 rounded-3xl group cursor-pointer mx-auto' >
                            <img className='w-[230px] h-[230px] mb-1' height={200} width={200} alt='asdasd' src={`${el.image}`} />
                             <p className='block group-hover:hidden font-subtitle text-subtitle text-2xl mt-10'>{el.name}</p> 
                              <div className='group-hover:block hidden'>
                                <div className='flex justify-between items-center'>
                            <p className='font-subtitle text-subtitle text-md'>{el.name}</p>
                            <p className='hover:opacity-65'><img className='hover:text-gray-200' height={20} width={20} src={"/homepage/up.png"} alt='asd' /></p>
                                </div>
                            <p className='text-black text-sm'>{el.description}</p>
                            </div>
                            
                        </div>
        </>
    )
}