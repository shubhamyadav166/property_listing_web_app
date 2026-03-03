import React, { useState } from 'react'

const usePopup = () => {
    const [open, setOpen] = useState(false);
    const togglePopup = () => {
        setOpen(prev => !prev);
    }

    return { open, setOpen, togglePopup }
}

export default usePopup
