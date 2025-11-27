import Slider from "react-slick"

function Testimonials() {

    const peoples = [
        {
            name: "Olivia",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 4
        },
        {
            name: "chris",
            image: "/testimonials/person.jpg",
            review: "Yak Donut was the perfect stop after a long trek! The donut was rich and flavorful, and the warm atmosphere made me feel at home. A must-visit in Namche!",
            stars: 5
        },
        {
            name: "daniel",
            image: "/testimonials/person.jpg",
            review: "Absolutely loved the yak milk donut! It was so soft and creamy, perfect after a cold morning in the Himalayas.",
            stars: 4
        },
    ]

    const settings = {
        dots: false,
        arrows:false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 3000,
        cssEase: "linear",
        responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                dots: false,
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
      };

  return (
    <div className='wrapper h-screen'>
        <div className="testimonials-section bg-[url('/homepage/storyBg.png')] bg-contain bg-center w-full px-32 py-12 ">
        <h1 className='font-title text-title text-4xl text-center mb-10'>Yak Donut Flavors <br /> That Everyone Enjoyed</h1>
        <div className="">
        <Slider className="" {...settings} >
                    {
                        peoples.map((el, i)=>{
                            return (
                                <SingleCard el={el} key={i} />
                            )
                        })
                    }
        </Slider>
                    </div>
        </div>

    </div>
  )
}

export default Testimonials


function SingleCard({el}){
    return (
        <>
        <div className='h-[250px] w-[22vw] mx-auto px-5 relative rounded-2xl bg-gradient-to-b from-[#E78831BD] to-[#EC0073E5]  ' >
                                    <img className='absolute -top-14 left-[50%] -translate-x-[50%] w-[100px] h-[100px] rounded-full border-2 border-white object-cover object-top  ' height={200} width={200} alt='asdasd' src={`${el.image}`} />
                                    <div className='mt-20 flex flex-col items-center justify-center h-full'>
                                    <p className='capitalize text-center  text-white text-xl mt-8'>{el.name}</p>
                                    <div className='flex justify-center items-center gap-3 mb-3'>
                                        {
                                            [...Array(el.stars)].map((i)=>(
                                                <img key={i} className='h-5 w-5' height={50} width={50} alt='asdasd' src={"/testimonials/Star.png"} />
                                            )) 
                                        }
                                    </div>
                                    <p className='text-sm text-center text-white'>{el.review}</p>
                                    </div>
                                </div>

        </>
    )
}