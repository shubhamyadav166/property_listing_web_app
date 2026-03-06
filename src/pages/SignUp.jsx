import React from 'react'
import { useState } from 'react'

const SignUp = () => {

    const [data, setData] = useState({ username: "", email: "", password: "" })
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:4545/api/user/register', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"

            },
            body: JSON.stringify(data)

        })

        let result = await res.json();
        console.log(result.message);

        console.log(res);

    }
    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }
    console.log(data);

    return (
        <div className='mt-25 flex flex-col justify-center items-center h-100'>
            <h1 className='text-xl lg:text-2xl'>Sign Up Page</h1>
            <div className='mt-10 gap-5 my-10'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col justify-center items-center gap-5'>
                        <div> <input className=" text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Enter Name' name="username" type="text" onChange={handlechange} value={data.username} /></div>
                        <div> <input className=" text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Email' name="email" type="text" onChange={handlechange} value={data.email} /></div>
                        <div> <input className=" text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Password' name="password" type="text" onChange={handlechange} value={data.password} /></div>
                        <div className='w-full'> <button className='bg-[#EDB25E] w-full rounded' type="submit">Sign Up</button></div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignUp
