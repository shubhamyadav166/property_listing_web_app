import React from 'react'
import { IoCallOutline } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div className='w-full bg-black '>
            <div className=' h-full lg:p-15 p-5 w-full  text-[rgb(251,246,246)] flex justify-around'>
                <div className='container flex flex-row items-center '>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7'>

                        <div className=''>
                            <div className='w-full'><a href="/"><img className='hidden lg:block h-15 w-45 mt-3' src="Final__logo.png" alt="" /></a></div>
                            <div className='mt-3'><p className=''>We pride ourselves on helping you find the perfect property that meets your budget. Specializing in projects across Gurgaon and Delhi NCR, we offer a tailored approach to home buying and property investment.</p></div>
                        </div>
                        <div className='w-full'>  <h1 className='text-xl'>Quick Links</h1>
                            <ul className='flex flex-col gap-4 mt-3'>
                                <li className='hover:underline active:underline'><Link to="/">Home</Link></li>
                                <li className='hover:underline active:underline ' ><Link to="/about">About Us</Link></li>
                                <li className='hover:underline active:underline'><Link to="/">Blog</Link></li>
                                <li className='hover:underline active:underline'><Link to="/">FAQs</Link></li>
                                <li className='hover:underline active:underline'><Link to="/">News & Insights</Link></li>
                                <li className='hover:underline active:underline'><Link to="/terms-conditions">Terms & Conditions</Link></li>
                                <li className='hover:underline active:underline'><Link to="/privacy-policy">Privacy policy</Link></li>
                                <li className='hover:underline active:underline'><Link to="/">Disclaimer</Link></li>

                            </ul>
                        </div>
                        <div className='w-full'>
                            <h1 className='text-xl'> Conctact Us </h1>
                            <a href="mailto:info@trsinfraventures.com" className='mt-5 active:text-black hover:underline' onClick={(e) => {
                                e.stopPropagation()
                                window.location.href = "mailto:info@trsinfraventures.com";
                            }}
                            >info@trsinfraventures.com</a>
                            <p>
                                <Link className='hover:underline active:text-black' to="/">TRS INFRA VENTURES,</Link>  Unit no. 2217, 22nd Floor, Tower 4, DLF Corporate Greens, Southern Peripheral Rd, Sector 74A, Gurugram, Haryana 122004
                            </p>
                            <p className="font-semibold flex flex-row gap-2 mt-2 active:text-black "><span> <IoCallOutline /></span>&nbsp; <span><a href="tel:+91 9289896500">+91 9289896500</a></span> </p>
                        </div>
                        <div className='w-full '>
                            <h1 className='text-xl'>Follow Us</h1>
                            <div className='flex flex-row mt-5 gap-7 text-2xl'>
                                <a href="https://x.com/trsinfraventure" className='text-white active:scale-95 active:text-black active:bg-white active:rounded-2xl' target='_blank'> <FaXTwitter /></a>
                                <a href="https://www.facebook.com/trsinfraventures/" className='text-white active:scale-95  active:text-black active:bg-white active:rounded-2xl' target='_blank'> <FaFacebook /></a>
                                <a href="https://www.instagram.com/trsinfraventures/" className='text-white text-2xl active:scale-95 active:text-black active:bg-white active:rounded-2xl' target='_blank'><IoLogoInstagram /></a>
                                <a href="https://www.linkedin.com/company/trs-infra-ventures/" className='text-white active:scale-95 active:text-black active:bg-white active:rounded-2xl' target='_blank'><FaLinkedin /></a>

                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </div >
    )
}

export default Footer
