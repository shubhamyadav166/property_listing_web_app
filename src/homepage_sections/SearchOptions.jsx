import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'


const SearchOptions = () => {
    const navigate = useNavigate()
    const [selectedOption, setSelectedOption] = useState("")
    const handleSearch = () => {
        if (!selectedOption) return alert("please select a property type")
        navigate(selectedOption)
    }

    return (
        <div>
            <div className='w-full  lg:block relative'>
                <div className='w-full text-center text-white mb-5'><h1 className='font-semibold text-2xl'>Discover Most Suitable Property</h1>
                    <p>Where dreams are given an address.</p></div>
                <div className='bg-white rounded-2xl text-gray-600 hidden md:flex lg:flex-row lg:justify-between gap-5 py-3 pl-3 pr-3'>
                    <div className='w-full'>
                        <Link to="/residential">
                            <div className='w-full flex flex-col items-center'>
                                <img className='w-13 h-15' src="/newproperties.png" alt="New Launch" /><p>New Launch</p>
                            </div>
                        </Link>
                    </div>
                    <div className='w-full'>
                        <Link to="/commercial">
                            <div className='w-full flex flex-col items-center'>
                                <img className='w-15 h-15' src="/commercial.png" alt="Cmmercial Property" /><p>Commercial&nbsp;Property</p>
                            </div>
                        </Link>
                    </div>
                    <div className='w-full'>
                        <Link to="/residential">
                            <div className='w-full flex flex-col items-center'>
                                <img className='w-18 h-15' src="/residential.png" alt="Residential Property" /><p>Residential&nbsp;Property</p>
                            </div>
                        </Link>
                    </div>
                    <div className='w-full'>
                        <Link to="/plots">
                            <div className='w-full flex flex-col items-center'>
                                <img className='w-14 h-15' src="/sco.png" alt="SCO Plots" /><p>(SCO)&nbsp;Plots</p>
                            </div>
                        </Link>
                    </div>
                    <div className='w-full'>
                        <Link to="/residential">
                            <div className='w-full flex flex-col items-center'>
                                <img className='w-18 h-15' src="/residential.png" alt="Luxury Residential" /><p>Luxury&nbsp;Residential</p>
                            </div>
                        </Link>
                    </div>

                </div>
                <div className='rounded-2xl bg-black/40 mt-5 py-7 grid md:grid-cols-4 lg:grid-cols-4 grid-cols-1 gap-5 px-3   justify-around'>
                    <div className='w-full'>
                        <input className='bg-white rounded-2xl text-[13px] px-2 py-2 w-full' type="text" placeholder='Search Keywords' />
                    </div>
                    <div className='w-full'>
                        <select className='bg-white text-gray-600 rounded-2xl w-full py-2 px-2' name="" id="" onChange={(e) => setSelectedOption(e.target.value)}>
                            <option>Category</option>
                            <option value="/commercial">Commercial</option>
                            <option value="/residential">Luxury Residential</option>
                            <option value="/commercial">(SCO) Plots</option>
                            <option value="/plots">Residential</option>

                        </select>
                    </div>

                    <div className='w-full'>
                        <select className='bg-white text-gray-600 rounded-2xl w-full py-2 px-2' name="" id="" onChange={(e) => setSelectedOption(e.target.value)}>
                            <option>Property type</option>
                            <option value="/residential">High Rise</option>
                            <option value="/residential">Mid Rise</option>
                            <option value="/plots">Low Rise Floors</option>
                            <option value="/commercial">Offices</option>
                            <option value="/plots">Villa </option>
                            <option value="/commercial">Shops</option>
                            <option value="/plots">Plots</option>
                            <option value="/commercial">Residential </option>
                        </select>
                    </div>
                    <div className='w-full'>
                        <button className='bg-[#EDB25E] text-white text-xl rounded-2xl w-full py-1 active:text-2xl active:border-4 active:border-black' onClick={handleSearch}>Search</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SearchOptions
