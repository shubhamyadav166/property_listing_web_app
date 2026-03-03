import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { property as properties } from '../../utils/properties'

const TrendingLocation = () => {

    let location = [{

        road: "SPR",
        name: "Southern Periferal Road",
        image: "/southern-peripheral-road.webp"
    },

    {
        road: "Sohna-Road",
        name: "Sohna Road",
        image: "/Sohna-Road.webp"
    },
    {
        road: "Manesar",
        name: "Manesar",
        image: "/Maneser.jpg"
    },
    {
        road: "Dwarka-Expressway",
        name: "Dwarka Expressway",
        image: "/Dwarka-Expressway.webp"
    },
    {
        road: "Golf-Course-Extension",
        name: "Golf Course Extension Road",
        image: "/Golf-Course-Extension-Road.webp"
    },
    {
        road: "Golf-Course-road",
        name: "Golf Course Road",
        image: "/Golf-Course-Road.jpg"
    },
    {
        road: "Noida-Expressway",
        name: "Noida Expressway",
        image: "/Noida-Expressway.jpg"
    },
    ]


    const Property = properties.filter((item) => item.tags?.includes("Popular"))


    return (
        <div className='mt-15'>
            <div className='w-full text-center'>
                <span className='text-[#EDB25E] font-semibold md:text-2xl'>Best Locations</span>
                <h1 className='text-[#121627] text-2xl md:text-3xl font-semibold tracking-wider'>TRENDING LOCATION</h1>
                <p1 className='text-gray-600 flex justify-center lg:ml-50 lg:mr-50 md:ml-25 md:mr-25'>Explore the most desirable neighborhoods and emerging locations, handpicked by our experts for their strong value proposition, lifestyle appeal, and long-term investment potential.</p1>
            </div>
            <div className='lg:mt-15 p-5 lg:px-30'>

                <Swiper modules={[Navigation, Pagination, Autoplay]}

                    // Basic configuration
                    spaceBetween={16}
                    slidesPerView={1}


                    // Responsive breakpoints
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    autoplay={{
                        delay: 3000, // 3 seconds per slide
                        disableOnInteraction: false, // keeps sliding even after hover/interaction
                    }}


                    // Navigation arrows (prev/next)

                    // navigation={{
                    //     nextEl: ".custom-next",
                    //     prevEl: ".custom-prev",
                    // }}


                    // Pagination (dots)
                    // pagination={{ clickable: true }}

                    allowTouchMove={false}
                    // Looping
                    loop={true} >


                    {

                        location?.map((card, i) => (

                            <SwiperSlide key={i} className=' bg-slate-50 rounded-2xl relative cursor-pointer' >
                                <Link to={`/property/${card.road}/${card.name}`}>
                                    <div className="slide-content items-center group py-5  ">
                                        <div className='overflow-hidden rounded-2xl'>
                                            <div className='w-full h-full relative'><img src={card.image} alt={card.road} className="rounded-4xl w-full h-50 transform transition-all duration-700 group-hover:scale-[1.15] ease-out object-cover " />
                                                <div className='absolute inset-0 w-full h-full bg-black/40 rounded-4xl group-hover:rounded-2xl'></div>
                                                <div className="absolute inset-0 flex flex-col justify-center pl-10 items-start text-white">
                                                    <h1 className="text-xl tracking-wider"> {card.name}</h1>
                                                    <p className='tracking-wide'>Gurugram</p>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </Link>
                            </SwiperSlide>

                        ))
                    }
                </Swiper>
            </div >
        </div >
    )
}

export default TrendingLocation
