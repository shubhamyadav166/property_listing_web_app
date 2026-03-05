import React from 'react'
import { useState } from 'react'

const SignUp = () => {

    const [data, setData] = useState({ name: "", email: "", password: "" })
    const handleSubmit = () => {

    }
    const handlechange = () => {

    }
    return (
        <div className='mt-25 text-center'>
            <h1 className='text-xl lg:text-2xl'>Sign Up Page</h1>
            <div className=' mt-10 gap-5'>
                <form method={handleSubmit}>
                    <div className='flex flex-col gap-5'>
                        <input placeholder='Enter Name' className='' name="name" type="text" value={data.name} />
                        <input placeholder='Email' className='' name="email" type="text" value={data.email} />
                        <input placeholder='Password' className='' name="password" type="text" value={data.password} />
                        <button type="submit">Sign Up</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignUp
