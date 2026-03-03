import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const OurPartners = () => {

    let logo = [

        {
            image: "/parteners/adani-realty.webp"
        },
        {
            image: "/parteners/Aditya_Birla_Group_Logo.svg.png"
        },
        {
            image: "/parteners/aipl.jpg"
        },
        {
            image: "/parteners/Ameya Group logo.png"
        },
        {
            image: "/parteners/bptp.png"
        },
        {
            image: "/parteners/central_park.jpg"
        },
        {
            image: "/parteners/conscient logo.jpg"
        },
        {
            image: "/parteners/dlf.jpg"
        },
        {
            image: "/parteners/elan.jpg"
        },
        {
            image: "/parteners/eldeco logo.png"
        },
        {
            image: "/parteners/emaar-logo-png_seeklogo-305352.png"
        },
        {
            image: "/parteners/Ganga realty logo.png"
        },
        {
            image: "/parteners/godrej.jpg"
        },
        {
            image: "/parteners/images.png"
        },
        {
            image: "/parteners/m3m logo.png"
        },
        {
            image: "/parteners/Max_Estates_logo.svg.png"
        },
        {
            image: "/parteners/OMAXE logo.png"
        },
        {
            image: "/parteners/orris logo.jpg"
        },
        {
            image: "/parteners/Signature global logo.gif"
        },
        {
            image: "/parteners/silver-glades logo.png"
        },
        {
            image: "/parteners/Sobha-Realty-Transparent-logo-Click-on-reality.png"
        },
        {
            image: "/parteners/ss group logo.png"
        },
        {
            image: "/parteners/Whiteland-logo.png"
        },
    ]

    return (
        <div className=" lg:my-20 w-full">
            <h2 className="text-center text-2xl  md:text-4xl text-black font-semibold tracking-wider">
                OUR PARTNERS
            </h2>
            <p className="text-center mb-15 text-gray-600">Exclusively partnering with the best companies across the globe.</p>

            <Swiper

                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={2} // how many logos to show at once
                loop={true} // infinite loop
                autoplay={{
                    delay: 1000, // 2 seconds per slide
                    disableOnInteraction: false, // keeps sliding even after hover/interaction
                }}
                breakpoints={{
                    640: { slidesPerView: 3, },
                    768: {
                        slidesPerView: 3,

                    },
                    1024: {
                        slidesPerView: 4,

                    },
                }}
                className="" >
                {
                    logo.map((item) => (

                        <SwiperSlide>
                            <div> <img src={item.image} alt="Adani Realty" className="h-16 w-auto object-contain" /></div>
                        </SwiperSlide>

                    ))


                }

            </Swiper>
        </div>
    );
};

export default OurPartners;