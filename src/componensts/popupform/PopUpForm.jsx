import React, { useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import useSubmit from '../customhooks/useSubmit'
import { useNavigate } from 'react-router-dom';



const PopUpForm = ({ open, togglePopup }) => {
    const navigate = useNavigate();
    const [data, setData] = useState({ name: "", email: "", phone: "", message: "" })
    const { loading, error, success, submitLead } = useSubmit();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }))
    }
    useEffect(() => {
        const orginalOverFlow = document.body.style.overflow;
        if (open) {
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.body.style.overflow = orginalOverFlow;
        }
    }, [open])
    // if (!open) return false;


    const handleSubmit = (e) => {
        e.preventDefault();
        submitLead("https://trs-back-end-1.onrender.com/api/user/formsubmit", data)
        togglePopup();
        navigate('/thank-you')
        setData({ name: "", email: "", phone: "", message: "" })



    }



    return (
        <div>{
            open && (
                <div className='absolute top-0 left-0 bg-black/60 h-screen w-full flex justify-center items-center'>
                    <div className='h-120 w-200 relative bg-white z-50 rounded-2xl'>

                        <form action="" onSubmit={handleSubmit}>
                            <div className='flex flex-row gap-5 border-rounded border-dotted border-gray-600 '>
                                <div className='h-120 w-110 p-5 px-10 hidden md:block'><img id="popup_img" src="./popup_image.jpg" className='h-full w-full rounded-xl flex justify-center items-center object-cover' alt="" /></div>
                                <div className='h-110 w-100 flex flex-col gap-5 text-black border-dotted border-black-200 p-5 px-10'>
                                    <h1 className='w-full text-center mt-10 text-2xl text-gray-600'>Get in Touch</h1>
                                    <label htmlFor="name">Name<input id='name' className='p-2 ml-8 lg:ml-6.5 rounded border-2 border-gray-600' value={data.name} onChange={handleChange} type="text" name="name" placeholder='Name' required="true" /></label>
                                    <label htmlFor="email">Email<input id="email" className='p-2 ml-[34px] md:ml-[50px] lg:ml-7.5 rounded border-2 border-gray-600' value={data.email} onChange={handleChange} type="email" name="email" placeholder='Email' required="true" /></label>
                                    <label htmlFor="phone">Phone<input id="phone" className='rounded ml-7 lg:ml-5.5 p-2 border-2 border-gray-600' value={data.phone} onChange={handleChange} type="text" name="phone" required="true" placeholder='Phone' /></label>
                                    <label htmlFor="message">Message  <input id="message" className='pl-2 lg:ml-0 xl:ml-0 py-2 rounded px-1 border-2 border-gray-600' value={data.message} onChange={handleChange} type="text" name="message" placeholder='Message' required="true" /></label>
                                    <button type='submit' className='bg-green-500 rounded font-bold p-2 mr-1 mt-2 active:bg-green-700 text-shadow-white'>Send Message</button>
                                    <p> <span>{loading}</span>
                                        <span>{success}</span>
                                        <span>{error} </span></p>
                                </div>
                            </div>
                        </form>
                        <button className='text-black text-2xl rounded-4xl absolute top-4 right-4 active:bg-[#EDB25E] active:text-white active:scale-100 ' onClick={togglePopup}><RxCross1 /></button>
                    </div>


                </div>
            )
        }
        </div>
    )
}

export default PopUpForm
