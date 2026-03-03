import React from 'react'
import { LiaStarSolid } from "react-icons/lia";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { reviwes } from "../../utils/Reviewers"
const Testimonials = () => {
    return (
        <>
            <div className='relative mt-25 w-full'>
                <div className='bg-[url("/testimonial-img.jpg")] inset-0 w-full h-110 md:h-[115vh] lg:h-[115vh] xl:h-[86vh] bg-cover py-24' />
                <div className='absolute top-0 left-0 w-full h-full bg-black/50'></div>
                <div className='absolute top-0 left-0 w-full h-full text-center mt-3'>
                    <h1 className='text-white text-3xl lg:text-4xl tracking-wider font-semibold md:mt-5 md:mb-5 lg:mt-10 lg:mb-10 sm:mt-2 sm:mb-2 mt-5 mb-5'>TESTIMONIALS</h1>

                    <div className=' lg:pl-25  lg:pr-25 overflow-hidden'>
                        <Swiper

                            modules={[Autoplay]}
                            spaceBetween={30}
                            slidesPerView={1} // how many logos to show at once
                            loop={true} // infinite loop
                            autoplay={{
                                delay: 3000, // 2 seconds per slide
                                disableOnInteraction: false, // keeps sliding even after hover/interaction
                            }}
                            breakpoints={{
                                320: { slidesPerView: 1 },   // mobile
                                640: { slidesPerView: 1 },   // sm
                                768: { slidesPerView: 1 },   // md
                                1024: { slidesPerView: 2 },  // lg
                                1280: { slidesPerView: 3 },  // xl
                            }}
                            className=' h-auto p-5 md:p-5' >
                            <div >

                                {

                                    reviwes.map((item) => (
                                        <SwiperSlide className="flex items-stretch">
                                            <div className='content-center text-black p-3 bg-blue-50 rounded-2xl'>

                                                <div className='mt-3 bg-transparent flex justify-center flex-col'>
                                                    <div className='w-full flex justify-center'><img className=' w-30 h-30 rounded-full' src={item.image} alt="" /></div>
                                                    <h1 className='mt-2 text-2xl'>{item.name}</h1>
                                                    <h1 className='text-xl m-1'>{item.property}</h1>

                                                    <p className='text-[12px] lg:text-[15px]'>{item.review}</p>
                                                </div>


                                            </div>
                                        </SwiperSlide>
                                    ))
                                }

                            </div>
                        </Swiper>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Testimonials
