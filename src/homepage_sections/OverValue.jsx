import React from 'react'

const OverValue = () => {
    return (
        <div>
            <h1 className='text-center font-semibold text-2xl md:text-3xl lg:text-4xl tracking-wider'>WHY CHOOSE US</h1>
            <div className='flex flex-col md:flex-row gap-3 md:gap-0 justify-center px-5 lg:pb-12 mt-7 '>

                <div className='md:w-1/2 px-1'>
                    <img className='rounded-4xl md:rounded-br-none md:rounded-tr-none md:rounded-tl-4xl md:rounded-bl-4xl w-full object-cover h-full' src="./popup_image.jpg" alt="" />
                </div>
                <div className='bg-slate-100 md:px-20 pt-5 md:w-1/2 px-1'>
                    <h1 className='text-xl lg:text-3xl'>TRS INFRA VENTURES </h1>
                    <h1 className='text-slate-600 mt-2'>Expertise : Commercial Projects | Residential Projects | Real Estate Investment | Client-Centric Solutions</h1>
                    <p>TRS Infra Ventures is a trusted real estate advisory firm based in Gurgaon, serving clients across Delhi NCR with a clear focus on transparency, expertise, and long-term value creation. We specialize in premium residential and commercial real estate, offering carefully verified and RERA-approved projects from leading developers.</p>
                    <p className='mt-5'> Driven by a client-first philosophy, we go beyond transactions to understand individual goals—whether it’s owning a dream home, expanding a business, or making a strategic real estate investment. Our team provides end-to-end guidance, from project selection and market insights to documentation and closure, ensuring a seamless and stress-free experience.</p>
                    <h1 className='font-bold mt-5'>Why Choose TRS INFRAVENTURES?</h1>
                    <div className='mt-5'>
                        <ol >
                            <li>
                                With deep knowledge of the Gurgaon and Delhi NCR real estate landscape, TRS Infra Ventures is committed to delivering honest advice, personalized solutions, and sustainable returns. Our reputation is built on trust, professionalism, and a dedication to helping our clients make confident and informed property decisions.
                            </li>
                            <li className='mt-5'>
                                <span className='font-bold'>Our Expertise</span>
                            </li>
                            <li className='mt-5'>
                                Residential Properties | Commercial Projects | Real Estate Investment Advisory | Client-Centric Solutions
                            </li>
                            <li className='mt-5'>
                                <span className='font-bold'>Our Promise </span>From residential and commercial properties to investment advisory, we cover all aspects of real estate with professionalism and integrity.
                            </li>
                            <li className='mt-5'>
                                To deliver transparent processes, genuine opportunities, and long-term value at every step of your real estate journey.
                            </li>
                        </ol>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default OverValue
