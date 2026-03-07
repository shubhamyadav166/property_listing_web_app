import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignIn = () => {

    const navigate = useNavigate();
    const [data, setData] = useState({ email: "", password: "" })
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:4545/api/auth/login', {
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
            setData({ email: "", password: "" })
            navigate('/')
        } else if (!res.ok) {
            alert(`Error is ${result.message} try again`)
            setData({ email: "", password: "" })
        }

    }
    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }
    console.log(data);

    return (
        <div className='mt-25 flex flex-col justify-center items-center h-100'>
            <h1 className='text-xl font-bold lg:text-3xl'>Sign In Page</h1>
            <div className='mt-10 gap-5 my-10'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col justify-center items-center gap-10'>
                        {/* <div> <input className=" text-xl lg:text-2xl text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Enter Name' name="username" type="text" onChange={handlechange} value={data.username} /></div> */}
                        <div className='w-full'> <input className="w-full text-xl lg:text-2xl text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Email' name="email" type="text" onChange={handlechange} value={data.email} /></div>
                        <div className='w-full'> <input className="w-full text-xl lg:text-2xl text-[#EDB25E] border-2 border-gray-500  rounded p-1" required placeholder='Password' name="password" type="text" onChange={handlechange} value={data.password} /></div>
                        <div className='w-full text-xl lg:text-2xl'> <button className='bg-[#EDB25E] w-full rounded hover:border-2 active:scale-110 hover:border-gray-500' type="submit">Sign In</button></div>
                    </div>
                </form>
                <div className='flex mt-5 justify-between  text-xl lg:text-2xl'><p>Don't have an account</p> <Link to="/signup"><button className='text-blue-400'>&nbsp;Sign Up </button> </Link> </div>
            </div>
        </div>
    )
}

export default SignIn
