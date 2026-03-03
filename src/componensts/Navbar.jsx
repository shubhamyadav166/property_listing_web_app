import React, { useState, useEffect } from 'react'
import "./Navbar.css";
import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import { NavLink } from 'react-router-dom';
import { FiChevronDown } from "react-icons/fi";
import usePopup from './customhooks/usePopup';
import PopUpForm from './popupform/PopUpForm'

const Navbar = () => {
    const { togglePopup, open } = usePopup();
    const [show, setShow] = useState(true)
    const [propertyOpen, setPropertyOpen] = useState(false)
    const [isVisible, setIsVisible] = useState(false);
    // Screen disable when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = isVisible ? "hidden" : "auto";

    }, [isVisible]);

    const handleClick = () => {
        setShow(!show)
        setIsVisible(!isVisible)
    }
    const menuhandle = () => {
        setPropertyOpen(!propertyOpen)
    }



    return (
        <>

            <div className='fixed top-0 left-0 z-20 w-full'>

                {/* Desktop */}

                <div className='hidden  lg:flex flex-row items-center justify-around bg-black text-white  w-full '>
                    <div className='w-full pl-27'> <img className='h-15 w-45' src="Final__logo.png" alt="" /> </div>
                    <div className='w-full'>
                        <ul className=' flex justify-center items-center gap-13 pr-30 '>
                            <li className='hover:text-[#EDB25E] hover:text-xl'><NavLink to="/">Home</NavLink></li>
                            <li className='hover:text-[#EDB25E] hover:text-xl '><NavLink to="/about">About&nbsp;Us</NavLink></li>
                            <li className='hover:text-[#EDB25E] relative group flex flex-row'>
                                <p className='flex hover:text-xl cursor-pointer'>Property<FiChevronDown
                                    className="transition-transform duration-200 -rotate-180 group-hover:rotate-0 mt-1 ml-2"
                                    size={18} /> </p>
                                <div className='absolute top-full hidden group-hover:flex flex-col justify-center gap-5 bg-white text-[#EDB25E] text-xl p-5 border-2 border-slate-500'>
                                    <NavLink to="/residential" className="pt-4 hover:text-2xl">Residential</NavLink><hr />
                                    <NavLink to="/commercial" className="pt-4 hover:text-2xl">Commercial</NavLink><hr />
                                    <NavLink to="/scoplots" className="pt- hover:text-2xl">(SCO)&nbsp;Plots</NavLink><hr />
                                </div>
                            </li>
                            <li className='hover:text-xl hover:text-[#EDB25E]'><NavLink to="/blogs">Blogs</NavLink></li>
                            <li className='hover:text-xl hover:text-[#EDB25E]'><NavLink to="/contactUs">Contact&nbsp;Us</NavLink></li>
                            <li><button onClick={togglePopup} className='bg-black cursor-pointer text-white p-2 hover:bg-[#EDB25E]  hover:text-xl hover:text-white active:border-4 active:border-black py-1 rounded-2xl'>Schedule&nbsp;a&nbsp;Meeting </button></li>
                        </ul>
                        {<PopUpForm open={open} togglePopup={togglePopup} />}
                    </div>
                </div>

                {/* Mobile */}
                <div className='flex flex-row justify-between items-center p-3 lg:hidden text-white bg-black'>
                    <div className='items-center'><img className='h-15 w-45 pl-5' src="Final__logo.png" alt="Brand logo" /></div>
                    <div className='text-3xl pr-10 font-bold'> {show ? <span onClick={handleClick}><CiMenuBurger /></span> : <span onClick={handleClick}><RxCross1 /></span>}</div>
                </div>


                {/* Mobile menu slider when click hamberger icon */}
                <ul className={`flex flex-col text-black bg-white p-10 left-0 top-20  gap-10 w-1/2 absolute h-screen transition-all duration-700 ${isVisible ? "z-20 translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}>
                    <li className='hover:text-[#EDB25E]' onClick={handleClick}><NavLink className={({ isActive }) =>
                        isActive
                            ? " hover:text-[#EDB25E]  px-3 py-1 rounded "
                            : "px-3 py-1"
                    } to="/">Home</NavLink></li>
                    <li className='hover:text-[#EDB25E]' onClick={handleClick}><NavLink className={({ isActive }) =>
                        isActive
                            ? " hover:text-[#EDB25E]  px-3 py-1 rounded"
                            : "px-3 py-1"
                    } to="/about">About Us</NavLink></li>


                    {/* Dropdown for mobile */}
                    <li className='hover:text-[#EDB25E] relative group ' >
                        <button onClick={(() => setPropertyOpen(!propertyOpen))} className='flex cursor-pointer'>Property <FiChevronDown className={`${propertyOpen ? " rotate-0" : "-rotate-180 "} ml-2 mt-1`} /></button>
                        {propertyOpen &&
                            <div className='flex flex-col gap-3 '>
                                <NavLink onClick={(() => {
                                    handleClick();
                                    menuhandle();
                                })} className={({ isActive }) =>
                                    isActive
                                        ? " hover:text-[#EDB25E]  px-3 py-1 rounded"
                                        : "px-3 py-1"
                                } to="/residential" style={{ paddingTop: "15px" }}>Residential</NavLink>
                                <NavLink onClick={(() => {
                                    handleClick();
                                    menuhandle();
                                })} className={({ isActive }) =>
                                    isActive
                                        ? " hover:text-[#EDB25E]  px-3 py-1 rounded"
                                        : "px-3 py-1"
                                } to="/commercial">Commercial</NavLink>
                                <NavLink onClick={(() => {
                                    handleClick();
                                    menuhandle();
                                })} className={({ isActive }) =>
                                    isActive
                                        ? " hover:text-[#EDB25E]  px-3 py-1 rounded"
                                        : "px-3 py-1"
                                } to="/plots">Plots</NavLink>
                            </div>}

                    </li>
                    {/* Dropdown end */}
                    <li className='hover:text-[#EDB25E]' onClick={handleClick}><NavLink className={({ isActive }) =>
                        isActive
                            ? "text-[#EDB25E] px-3 rounded"
                            : "px-3"
                    } to="/blogs">Blogs</NavLink></li>
                    <li className='hover:text-[#EDB25E]' onClick={handleClick}><NavLink className={({ isActive }) =>
                        isActive
                            ? "text-[#EDB25E] px-3 rounded"
                            : "px-3"
                    } to="/contactUs">Contact&nbsp;Us</NavLink></li>
                    {/* <li className='hover:text-[#EDB25E] cursor-pointer' ><button onClick={handleScheduleClick}  ><span className=' text-white bg-[#EDB25E] lg:pl-10 lg:mr-15  active:border-4 active:border-black py-1 px-2 rounded-2xl'>Schedule&nbsp;a&nbsp;Meeting </span></button></li> */}

                </ul>


            </div >



        </>
    )
}

export default Navbar
