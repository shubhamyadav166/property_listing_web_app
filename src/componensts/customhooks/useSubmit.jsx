import React, { useState } from 'react'

const useSubmit = () => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const submitLead = async (URL, data) => {
        setLoading(true);
        setError(null);
        setSuccess(null);
        try {


            const res = await fetch(URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })

            if (!res.ok) throw new Error("Something went wrong")

            const result = await res.json();
            setSuccess(result)
            return result;

        } catch (err) {
            setError(err.message || "Sothing went wrong!")
            throw err;

        } finally {
            setLoading(false)
        }
    }
    return (
        { loading, error, success, submitLead }
    )
}

export default useSubmit
