import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({ username: "", email: "", password: "" })
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:4545/api/auth/signup', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"

            },
            body: JSON.stringify(data)

        })

        let result = await res.json();

        // console.log(result.message);
        // alert("Message" + result.message)
        // console.log(result);
        // console.log(res);

        if (res.ok) {
            alert(`Message ${result.message}`)
            setData({ username: "", email: "", password: "" })
            navigate('/signin')
        } else if (!res.ok) {
            alert(`Error is ${result.message} try again`)
            setData({ username: "", email: "", password: "" })
        }

    }
    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }
    console.log(data);

    return (
        <div className='mt-25 flex flex-col justify-center items-center h-100'>
            <h1 className='text-xl font-bold lg:text-3xl'>Sign Up Page</h1>
            <div className='mt-10 gap-5 my-10'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col justify-center items-center gap-5'>
                        <div className='w-full'> <input className="w-full text-xl lg:text-2xl text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Enter Name' name="username" type="text" onChange={handlechange} value={data.username} /></div>
                        <div className='w-full'> <input className="w-full text-xl lg:text-2xl text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Email' name="email" type="text" onChange={handlechange} value={data.email} /></div>
                        <div className='w-full'> <input className="w-full text-xl lg:text-2xl text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Password' name="password" type="text" onChange={handlechange} value={data.password} /></div>
                        <div className='w-full text-xl lg:text-2xl p-1'> <button className='bg-[#EDB25E] w-full rounded hover:border-2 active:scale-110 hover:border-gray-500' type="submit">Sign Up</button></div>
                    </div>
                </form>
                <div className='flex justify-between  text-xl lg:text-2xl'> <Link to="/signin"><button className='text-blue-400'>Sign In &nbsp;</button> </Link> <p>If you have already Sign Up</p></div>
            </div>
        </div>
    )
}

export default SignUp
