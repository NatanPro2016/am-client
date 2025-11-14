import React from 'react'

const button = ({ action, name }) => {
    return (
        <button
            onClick={action}
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-900 transition"
        >
            {name}
        </button>
    )
}

export default button
