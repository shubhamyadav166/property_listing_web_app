import React from 'react'
import { TbCheck } from "react-icons/tb";
import { Link } from 'react-router-dom'

const Thankyou = () => {
    return (
        <>
            <div className='h-screen flex justify-center items-center'>

                <div className='flex flex-col items-center'>
                    <div className=''><TbCheck className='w-20 h-20 border-3 border-green-700 rounded-full' /></div>
                    <h1 className='mt-10 text-2xl lg:text-5xl font-bold text-black-700'>Thank You!</h1>

                    <p className='text-center mt-5 mx-5  lg:mt-5 md:mx-35 hidden md:block '>Thank you for sharing your information with us. Our experts will get in touch with you within 24 hours to assist you further. We work tirelessly to ensure a smooth and transparent property acquisition experience for our clients. Rest assured, your details are secure and confidential, protected under our strict privacy policy. We look forward to helping you find the right property with confidence and ease.</p>
                    <p className='mt-5 ml-7 md:hidden text-center'>Thank you for reaching out! Our experts will contact you within 24 hours.
                        Your information is safe with us and protected under our privacy policy.</p>

                    <button className='bg-green-600 font-bold rounded p-2 px-3 text-white mt-10 active:text-2xl active:text-white'> <Link to="/">Go back to home page</Link></button>

                </div>
            </div>
        </>
    )
}

export default Thankyou
