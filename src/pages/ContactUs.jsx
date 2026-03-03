import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Locations from '../componensts/location/Locations'

import Section1 from '../componensts/firstSectionOfPrivacy/Section1'

const ContactUs = () => {
    const navigate = useNavigate()
    const [data, setData] = useState({
        name: "", email: "", phone: "", message: ""
    })
    const location = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4100164105694!2d76.99521207460741!3d28.40688247578869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d3d0071a539d5%3A0xf481aa53fd41679b!2sTRS%20Infra%20Ventures!5e0!3m2!1sen!2sin!4v1768373996708!5m2!1sen!2sin";

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }


    /////////////// fetch form data for php mail


    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.log(data);
        try {
            const response = await fetch("https://trs-back-end-1.onrender.com/api/user/formsubmit"
                ,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },


                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            if (result.message) {

                if (result.success) {
                    navigate('/thank-you')
                }

                setData({ name: "", email: "", phone: "", message: "" })
            } else {
                alert("Error: " + (result.message || "Failed to send"));
            }
        } catch (error) {
            console.error("Fetch error:", error.message);
            alert("Server error ❌", error.message);
        }
    };










    //  /// this is the direct lead at any google account through react only

    // const formSubmit = (e) => {
    //     e.preventDefault();
    //     let res = document.getElementById("response")
    //     res.innerText = "Sending ..........."
    //     window.emailjs.send(
    //         "service_sa6oqkb",
    //         "template_pa1ne1k",
    //         data,
    //         "keIEnq1riJSzhnsCq"
    //     ).then(() => {
    //         console.log("sended .........");
    //         let res = document.getElementById("response")
    //         res.style.color = "green"
    //         res.innerText = "Send Successfully"

    //         setData({ name: "", email: "", phone: "", message: "" });

    //     }).catch(() => {
    //         let res = document.getElementById("response")
    //         res.style.color = "red"
    //         res.innerText = "Somthing went wrong"
    //     })
    // }

    return (
        <div>
            <div>
                {/* Section 1 */}
                <div>
                    {<Section1 terms="Contact Us" image="./Contact_us_front_img.jpg" />}
                </div>
                <div className='flex flex-col gap-7 md:flex-row w-full justify-center mt-25 pb-10'>
                    <div className=' bg-amber-50 border-2 w-full lg:w-3/4 border-slate-200 lg:mt-10  lg:ml-30 '><h1 className='p-5 md:p-10 text-2xl text-black '>Schedule A Meeting With Us</h1>
                        <p className='px-5 md:px-7'>
                            Looking to discuss a property or need expert guidance? Pick a date that works for you and book a one-on-one meeting with our real estate professionals.
                        </p>
                        <form action="" onSubmit={handleSubmit}>
                            <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 p-5 '>
                                <div><input className='w-full p-1 px-2 outline-slate-500 border-2 border-slate-200 text-slate-700 rounded-xl' type="text" name="name" placeholder='Enter Name' required value={data.name} onChange={handleChange} /></div>
                                <div><input className='w-full p-1 px-2 outline-slate-500 border-2 border-slate-200 text-slate-700 rounded-xl' type="text" name="email" placeholder='Enter Email' required value={data.email} onChange={handleChange} /></div>
                                <div><input className='w-full p-1 px-2 outline-slate-500 border-2 border-slate-200 text-slate-700 rounded-xl' type="text" name="phone" placeholder='Enter Phone Number' required value={data.phone} onChange={handleChange} /></div>
                                <div><textarea className='w-full p-1 px-2 outline-slate-500 border-2 border-slate-200 text-slate-700 rounded-xl' type="textarea" name="message" placeholder='Requirements' required value={data.message} onChange={handleChange} /></div>

                            </div>
                            <button className='bg-black text-white p-2 hover:bg-slate-600 active:border-4 active:border-black  rounded-2xl ml-5' type="submit">
                                Send&nbsp;Message
                            </button>
                            <p id="response"></p>
                        </form>
                    </div>
                    <div className='  bg-amber-50 border-2 border-slate-200 w-full lg:mt-10 lg:mr-30 md:w-1/2 pb-20 '><h1 className='p-5 md:p-10 text-2xl text-slate-600 '>Contact Us</h1>
                        <p className='px-5 md:px-10'>Whether you're ready to buy, just exploring options, or need expert advice, our team is here to help. Reach out today and take the next step toward your perfect property.</p>
                        <h1 className='mt-5 pl-5 lg:pl-10 text-xl'>Address</h1>
                        <p className='mt-5 pl-5 lg:pl-10'>
                            TRS Infra Ventures, Unit no. 2217, 22nd Floor, Tower 4, DLF Corporate Greens, Southern Peripheral Rd, Sector 74A, Gurugram, Haryana 122004
                        </p>
                        <h1 className='mt-5 pl-5 lg:pl-10 text-xl'>Phone</h1>
                        <p className='mt-5 pl-5 lg:pl-10'>+91 9289896500 </p>
                        <h1 className='mt-5 pl-5 lg:pl-10 text-xl'>Mail</h1>
                        <p className='mt-5 pl-5 lg:pl-10'>info@trsinfraventures.com</p>
                    </div>
                </div>

                {/* Location Map */}
                <div className='w-full h-[50vh] sm:h-[60vh] md:h-[80vh] lg:h-[90vh] xl:h-screen '>

                    {<Locations location={location} />}
                </div>
            </div >

        </div >
    )
}

export default ContactUs
