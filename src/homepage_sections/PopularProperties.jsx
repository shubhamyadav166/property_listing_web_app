import React from 'react'
import { HiLocationMarker } from 'react-icons/hi'
import { FaArrowRight } from "react-icons/fa6";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { property as properties } from '../../utils/properties'

const PopularProperties = () => {

    const Property = properties.filter((item) => item.tags?.includes("Popular"))


    return (
        <div className='mt-5 lg:mt-15'>
            <div className='w-full text-center'>
                <span className='text-[#EDB25E] font-semibold md:text-2xl'>Best Choice</span>
                <h1 className='text-[#121627] text-2xl md:text-3xl font-semibold tracking-wider'>TRENDING PROPERTIES</h1>
                <h1 className='text-gray-600'>The latest handpicked masterpiece comes along with unforgettable experiences.</h1>
            </div>
            <div className='p-5 lg:mt-15 lg:px-30'>
                <div className="custom-next swiper-button-next "></div>
                <div className="custom-prev swiper-button-prev "></div>
                <Swiper modules={[Navigation, Pagination, Autoplay]}

                    // Basic configuration
                    spaceBetween={16}
                    slidesPerView={1}


                    // Responsive breakpoints
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 3 },
                    }}
                    autoplay={{
                        delay: 3000, // 2 seconds per slide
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
                    loop={true}>


                    {

                        Property.map((card, i) => (

                            <SwiperSlide key={i} className=' bg-slate-50 rounded-2xl relative cursor-pointer' >
                                <Link to={`/property/${card.type}/${card.name}/${card.id}`} key={card.id}>
                                    <div className="slide-content items-center group py-5  ">
                                        <div className='overflow-hidden relative rounded-2xl'>  <img src={card.image} className="rounded-4xl w-full h-50 transform transition-all duration-700 group-hover:scale-[1.15] ease-out object-cover " />
                                            <div className='bg-black/10 rounded-4xl group-hover:rounded-2xl absolute inset-0'></div>
                                        </div>
                                        <div className='rounded-xl text-black group-hover:scale-110 mx-5 p-2'>
                                            <h1 className='pl-6 text-2xl  lg:text-[20px]'>{card.name}</h1>
                                            {/* <h1 className='pl-6 flex flex-row gap-2 mt-2 '><HiLocationMarker className='mt-1' /> {card.location}</h1> */}
                                            <h1 className='flex gap-3 mt-2 ml-5'><HiLocationMarker className='mt-1' />  Gurgaon</h1>
                                            {/* <p className='pl-6'>{card.id}</p> */}


                                            <span className='text-[#EDB25E] font-bold group-hover:scale-110 flex gap-5 mt-3 pl-7 group-hover:pl-10 '>EXPLORE <FaArrowRight className='mt-1' /> </span>

                                        </div>
                                        <h1 className=" absolute top-45 left-6 text-white bg-black/30 p-1  rounded-2xl text-2xl font-bold"> {card.price}</h1>
                                        <p className='absolute top-10 left-6 bg-black/40 text-white rounded-2xl p-1 px-2'>Residential</p>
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

export default PopularProperties
