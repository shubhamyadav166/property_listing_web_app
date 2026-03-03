import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { HiLocationMarker } from "react-icons/hi";
import Section1 from '../componensts/firstSectionOfPrivacy/Section1';
import { property as properties } from '../../utils/properties'
const AccordingToLocation = () => {
    const { road } = useParams();
    const { name } = useParams();
    console.log(road);
    const property = properties.filter((prop) => prop.roadside === road)
    console.log(property);



    return (
        <div className='mt-15 mb-15'>
            <div className='font-semibold'>{<Section1 terms={name} image="/Contact_us_front_img.jpg" />}</div>
            <div className='mt-10'>
                <h1 className='w-full pl-5 md:pl-15 lg:pl-25 text-2xl sm:pl-10 lg:text-4xl'>{name}&nbsp;Property</h1>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-7 pl-5 pr-5 mt-10'>
                {property.map((prop) => (
                    <div className='mt-10'>

                        <Link to={`/property/${prop.type}/${prop.name}/${prop.id}`}>
                            <div className="slide-content items-center relative group">
                                <div className='overflow-hidden rounded-2xl '> <img src={prop.image} className=" object-cover bg-black/40  rounded-4xl w-full h-50 transform transition-all duration-700 group-hover:scale-[1.2] ease-out  " />

                                </div>

                                <h1 className='pl-6 text-slate-800 lg:text-xl group-hover:text-2xl'>{prop.name}</h1>
                                <p className='absolute left-4 top-5 bg-black/40 rounded-2xl p-1 text-white'>Residential</p>
                                <h1 className='pl-6 flex flex-row gap-2 mt-2 group-hover:text-xl '><HiLocationMarker className='mt-1' /> {prop.location}</h1>
                                {/* <p className='pl-6'>{prop.id}</p> */}
                                {/* <p className='absolute top-10 left-6 bg-black/40 text-white rounded-2xl p-1 px-2'>resale</p> */}
                                <h className=" absolute top-40  left-4  bg-black/30 p-1 text-white rounded-2xl text-2xl font-bold"> {prop.price}</h>
                            </div>
                        </Link>

                    </div>
                ))}
            </div>
        </div>
    )
}

export default AccordingToLocation
