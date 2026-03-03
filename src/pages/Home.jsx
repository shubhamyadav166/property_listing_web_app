import React from 'react'
import { NavLink } from 'react-router-dom';
import { HiLocationMarker } from 'react-icons/hi'
import PopularProperties from '../homepage_sections/PopularProperties';
import Value from '../homepage_sections/Value';
import OurPartners from '../homepage_sections/OurPartners';
import SearchOptions from '../homepage_sections/SearchOptions';
import Testimonials from '../homepage_sections/Testimonials';
import TrendingLocation from '../homepage_sections/TrendingLocation';
import OverValue from '../homepage_sections/OverValue';



const Home = () => {
    return (
        <>
            <div className="relative top-0 z-5">
                {/* Background Video */}
                <div className='h-[90vh] sm:h-screen relative'>
                    <video
                        className="h-[90vh] sm:w-full sm:h-screen w-full object-cover"
                        src="./trs_home_video.mp4"
                        autoPlay
                        loop
                        muted
                    ></video>
                    <div className='bg-black/40 absolute inset-0 w-full h-full'></div>

                    <div className='absolute inset-0   w-full flex justify-center items-center   '>
                        {/* home screen search bar */}

                        {<SearchOptions />}

                    </div>
                </div>
                {/* Home Content */}
                {/* treding Location */}
                <div>{<TrendingLocation />}</div>

                {/* popular properties */}
                <div >  <PopularProperties /></div>

                {/* values section */}
                {/* <div><Value /></div> */}
                <div className='mt-10 md:mt-20 '>{<OverValue />}</div>

                {/* Testimonials */}
                <div>{<Testimonials />}</div>
                {/* Companies section */}
                <div className='m-10'>  <OurPartners /></div>

            </div >
        </>
    )
}

export default Home
