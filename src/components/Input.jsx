import React from 'react'

function input({ setValue, label, value, type = 'text', placeholder }) {
    return (
        <div>
            <label className="block text-gray-700 text-sm mb-1">{label}</label>
            <input
                type={type}
                placeholder={placeholder || `Enter your ${label}`}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
            />
        </div>
    )
}

export default input
