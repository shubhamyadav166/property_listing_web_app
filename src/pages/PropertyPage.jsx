import React, { useState } from 'react'
import { IoCallOutline } from "react-icons/io5";
import { CiMail } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";
import { useParams, Link } from 'react-router-dom'
import { property as properties } from '../../utils/properties'
import Locations from '../componensts/location/Locations';
const PropertyPage = () => {
    const { id } = useParams();
    const property = properties.find((p) => p.id === Number(id));
    const [share, setShare] = useState(false)
    console.log(property.map);

    return (
        <div className='mt-15 relative'>

            {property && (
                <div>
                    {/* First section */}
                    <div className='p-5 lg:pl-29 '>
                        <div className='rounded p-5'>    {/* Home page address and type of property */}
                            <div className='mt-10'> <Link to="/" className='text-blue-600'>Home</Link><label htmlFor="">&nbsp;&nbsp;/&nbsp;</label> <Link to={`/${property.type.toLowerCase()}`} className='text-blue-600'>{`${property.type}`}</Link><label htmlFor="">&nbsp;&nbsp;/&nbsp;</label><span className='text-gray-600'>{property.name}</span>
                            </div>
                            <div className='flex justify-between items-center'>
                                <div>                            <h1 className='mt-5 text-4xl text-gray-600'>{property.name}</h1>
                                    <p className='mt-2'>{property.location}</p>
                                </div>
                                <div className='flex flex-row justify-center gap-3 items-center mr-50'>
                                    <h1 ><a href="tel:+91 9289896500"><IoCallOutline className='text-white text-2xl rounded-2xl p-1 bg-black' /></a></h1>
                                    <h1 ><a href="mailto:trsinfraventures.com"><CiMail className='text-white text-2xl rounded-2xl p-1 bg-black' /></a></h1>
                                    <h1 className='text-4xl text-gray-600'>{property.price}</h1>
                                </div>
                            </div>
                        </div>
                        <div className='lg:w-5/8 md:w-5/8 mt-5' > <img className='rounded-xl w-full h-85 lg:h-[70vh]' src={property.image} alt={property.name} /></div>
                    </div>
                    {/* Property details after imag and name */}
                    <div className='flex lg:flex-row gap-10 bg-gray-100 lg:pl-29 p-5  flex-col'>
                        <div className='lg:w-5/8 w-full'>
                            <div className=' bg-white rounded-xl border mt-25 border-gray-300 '>
                                {/* configuration  payment plan and sizes */}
                                <div className='flex flex-row justify-between gap-5 p-5'>
                                    <h1 className='bg-gray-100 rounded p-1 '>{property.propertyType}</h1>
                                    <h1 className='bg-gray-100 rounded p-1 '>Payment Plan: {property.Payment_Plan}</h1>
                                    <h1 className='bg-gray-100 rounded p-1 '>Size :{property.size}</h1>
                                    {/* button for share */}
                                    <h1>
                                        <button onClick={() => setShare(!share)} className='bg-[#EDB25E] rounded p-1 px-5 text-white cursor-pointer'>Share</button>
                                        {share &&
                                            <div className='flex flex-col gap-2 px-3 bg-gray-200 absolute rounded border border-gray-400  mt-1'>
                                                <a className='inline-flex' href="https://twitter.com"><FaXTwitter />&nbsp;Twitter</a><hr />
                                                {/* <a className='inline-flex' href="https://facebook.com"><FaFacebook />&nbsp;Facebook</a><hr /> */}
                                                <a className='inline-flex' href="https://www.instagram.com"> <IoLogoInstagram className='bg-black text-white rounded' />&nbsp;Instagram</a><hr />
                                                <a className='inline-flex' href="https://linkedin.com">  <FaLinkedin className=' text-black rounded' />&nbsp;Linkdin</a><hr />
                                            </div>
                                        }
                                    </h1>
                                </div>
                                {/* description */}
                                <div className='mt-10 p-5'>
                                    <h1 className='sm:text-2xl text-3xl text-gray-600'>Description</h1>
                                    <h1 className='lg:text-4xl   text-3xl mt-5 lg:mt-10'> <span>{property.name}</span>&nbsp;-&nbsp;<span>{property.type}&nbsp;in</span>&nbsp;{property.location}</h1>

                                    <div>

                                        {
                                            property.contentParagraphs?.map((para, i) => (
                                                <p key={i} className='pt-5'>{para} </p>
                                            ))
                                        }
                                    </div>
                                </div><hr className='text-gray-300' />
                                {/* Property Details */}
                                <div className='p-5 mt-5 md:mt-10'>
                                    <h1 className='sm:text-2xl text-3xl text-gray-600'>Property Details</h1>
                                    <div className='grid mt-5 gap-5 lg:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-2'>
                                        <h1>Price:&nbsp;<span className='font-semibold'>{property.price}</span></h1>
                                        <h1>Size:&nbsp;<span className='font-semibold'>{property.size}</span></h1>
                                        <h1>Possession Year:&nbsp;<span className='font-semibold'>{property.Possession_Year}</span></h1>
                                        <h1>Property Type:&nbsp;<span className='font-semibold'>{property.propertyType}</span></h1>
                                        <h1>Property Status:&nbsp;<span className='font-semibold'>{property.status}</span></h1>
                                        <h1>Rera Number:&nbsp;<span className='font-semibold'>{property.rera}</span></h1>

                                    </div>
                                </div>
                            </div>
                            {/* Amenities */}
                            <div className=' bg-white rounded-xl border mt-5 lg:mt-10 border-gray-300 p-5'>
                                <h1 className='sm:text-2xl text-3xl text-gray-600'>Amenities</h1>
                                <div className='grid mt-5 gap-5 lg:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 '>
                                    {
                                        property.amenities?.map((amenities, i) => (
                                            <h1 key={i} className='mt-3'>{amenities}</h1>
                                        ))
                                    }
                                </div>
                            </div>

                            {/* Locations */}
                            <div className=' bg-white rounded-xl border mt-5 lg:mt-10 border-gray-300 p-5'>
                                <div className='flex flex-col lg:flex-row justify-between'> <h1 className='sm:text-2xl text-3xl text-gray-600'>Location</h1> <p>{property.location}</p></div>
                                <div className='w-full h-100 mt-5'>

                                    {<Locations location={property.map} />}

                                </div>
                            </div>

                            <div className=' bg-white rounded-xl border mt-5 lg:mt-10 border-gray-300  '>
                                <div className='mt-10 pl-5'><h1 className='sm:text-2xl text-3xl text-gray-600'>Hightlights</h1>
                                    {


                                        property.highlights?.map((Highlight, i) => (
                                            <li key={i} className='mt-3'>{Highlight}</li>
                                        ))

                                    }
                                </div >

                                <div className='mt-10 pl-5'> <h1 className='sm:text-2xl text-3xl text-gray-600'> Project Specifications</h1>
                                    {

                                        property.projectSpecifications?.map((amenities, i) => (
                                            <li key={i} className='mt-3'>{amenities}</li>
                                        ))
                                    }
                                </div>
                                <div className='mt-10 pl-5'> <h1 className='sm:text-2xl text-3xl text-gray-600'> Whats Nearby</h1>
                                    {

                                        property.whatsNearby?.map((amenities, i) => (
                                            <li key={i} className='mt-3'>{amenities}</li>
                                        ))
                                    }
                                </div>
                            </div>

                        </div>
                        <div className='bg-yellow-500 sticky top-20 mt-25 right-6 h-120 lg:w-80 w-full text-black rounded-2xl p-5'>hello</div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PropertyPage
