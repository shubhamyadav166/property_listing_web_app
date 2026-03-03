import React from 'react'
import { Link } from 'react-router-dom'
import { HiLocationMarker } from "react-icons/hi";
import Section1 from '../componensts/firstSectionOfPrivacy/Section1'

import { property as properties } from '../../utils/properties'

const Commercial = () => {

  let property = properties.filter((item) => item.type.toLocaleLowerCase() === "commercial")


  return (
    <>
      <div className='pt-10 mb-10'>

        <div>{<Section1 terms="Commercial Property In Gurugram" image="./commercial.img.jpg" />}</div>
        <div>  <h1 className='pl-5 sm:pl-10 md:pl-15 lg:pl-25 text-2xl md:text-3xl lg:text-4xl text-[#121627] md:mt-10 lg:mt-20'>Properties</h1>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 lg:gap-8  lg:mt-10  pl-5 pr-5'>

            {property && property.map((prop, i) => (

              <div key={i} className='mt-10'>

                <Link to={`/property/${prop.type}/${prop.name}/${prop.id}`} key={prop.id}>
                  <div className="slide-content items-center relative group">
                    <div className='overflow-hidden rounded-2xl'> <img src={prop.image} className="rounded-4xl w-full h-50 object-cover bg-black/40 transform transition-all duration-700 ease-out group-hover:scale-[1.2]" />

                    </div>

                    <h1 className='pl-6 text-slate-800 text-2xl lg:text-xl group-hover:text-2xl'>{prop.name}</h1>
                    <p className='absolute left-4 top-5 bg-black/40 rounded-2xl p-1 text-white'>Commercial</p>
                    <h1 className='pl-6 flex flex-row gap-2 mt-2 group-hover:text-xl '><HiLocationMarker className='mt-1' /> {prop.location}</h1>
                    {/* <p className='pl-6'>{prop.id}</p> */}
                    {/* <p className='absolute top-10 left-6 bg-black/40 text-white rounded-2xl p-1 px-2'>resale</p> */}
                    <h className=" absolute top-40  left-4 bg-black/30 p-1  text-white rounded-2xl text-2xl font-bold"> {prop.price}</h>
                  </div>
                </Link>

              </div>

            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Commercial

