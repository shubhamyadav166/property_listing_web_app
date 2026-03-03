import React from 'react'
import { Link } from 'react-router-dom'
import Section1 from '../componensts/firstSectionOfPrivacy/Section1'

const About = () => {
    return (
        <div className='flex flex-col justify-center pb-20'>
            <div>
                {<Section1 terms="About Us" image="./Contact_us_front_img.jpg" />}
            </div>

            {/* First section */}
            <div className='container mx-auto p-5 lg:p-10 lg:pl-15 lg:pr-15'>
                <section className='flex justify-center flex-col items-center mt-5 lg:mt-15 text-xl lg:text-3xl'><h1>Who We Are</h1>
                    <h2 className='content-center mt-5 lg:mt-7'>Your Trusted Partner in Smart Real Estate Investments.</h2>
                </section>

                <section className='mt-7 lg:mt-10'>
                    <p>
                        <a href="https://trsinfraventures.com" target="_blank" rel="noopener noreferrer">
                            <strong>TRS Infra Ventures</strong>
                        </a>, is a trusted real estate consultancy and channel partner, committed to helping clients make informed property decisions with confidence. We specialize in connecting buyers and investors with premium residential and commercial real estate projects developed by leading builders.
                    </p>

                    <p className=''>
                        With a strong presence in Gurgaon and surrounding regions, <a href="https://trsinfraventures.com" target="_blank" rel="noopener noreferrer">
                            <strong>TRS Infra Ventures</strong></a> focuses on delivering transparent, customer-centric, and result-oriented real estate solutions. Our team works closely with reputed developers to offer verified projects, ensuring clarity in pricing, documentation, and project details at every stage.
                    </p>
                </section>

                <section className=''>
                    <p>

                        We understand that real estate is more than just a transaction—it’s a long-term investment. That’s why we prioritize honesty, professionalism, and personalized service to match each client’s unique requirements. From site visits and project comparisons to documentation assistance and post-sales support, we guide our clients throughout the entire buying journey.
                    </p>

                    <p className=''>
                        <a href="https://trsinfraventures.com" target="_blank" rel="noopener noreferrer">
                            <strong>At TRS Infra Ventures</strong></a>
                        , our mission is to build lasting relationships by delivering value-driven real estate advisory services and helping our clients secure the right property with peace of mind.
                    </p>
                </section>

                <section className=''>
                    <p>
                        At
                        <a href="https://trsinfraventures.com/about" target="_blank" rel="noopener noreferrer">
                            <strong> TRS INFRAVENTURES</strong>
                        </a>,
                        we’re not just helping you buy property—we’re helping you grow your future.
                    </p>
                </section>
            </div>

            {/* Second Section */}



            <h1> <button className='bg-black text-white border-2 rouded-2xl ml-5 lg:ml-30 mt-10 rounded-xl border-black p-1'>   <Link to="/">Return to Home Page </Link></button></h1>
        </div>
    )
}

export default About
