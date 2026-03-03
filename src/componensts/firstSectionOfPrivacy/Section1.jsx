import React from 'react'
import { Link } from 'react-router-dom'
const Section1 = (props) => {
    return (
        <div>
            <div className='w-full relative'><img className='w-full bg-black/40 object-cover h-90' src={props.image} alt="" />

                <div className='absolute bg-blue-900/20 top-0 w-full h-90'>
                    <p className='absolute top-30 left-5 sm:left-10 md:left-15 text-white lg:text-2xl'><Link to="/" >Home </Link> &nbsp;/&nbsp; {props.terms}</p>
                    <h1 className='absolute top-40 left-5 sm:left-10 md:left-15 text-2xl lg:text-5xl text-slate-100 font-bold '>{props.terms}</h1>
                </div>
            </div>
        </div>
    )
}

export default Section1
