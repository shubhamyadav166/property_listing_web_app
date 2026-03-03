import React from 'react'

const Locations = (props) => {
    return (
        <div className='h-full w-full'>
            <iframe src={props.location} width="100%" height="100%" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
    )
}

export default Locations
