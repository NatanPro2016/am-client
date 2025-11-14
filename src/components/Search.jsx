import { FiSearch } from 'react-icons/fi';
import React from 'react'

export default function Search({ setValue, value }) {
  return (
    <div className='flex gap-2 items-center bg-gray-100 px-2 py-1 rounded-md'>
      <FiSearch size={20} color='#9CA3B6' />
      <input type="text" placeholder='Search every thing on every page (ctrl + k)' onChange={(e) => setValue(e.target.value)} value={value} className='focus:outline-none bg-inherit placeholder-gray-700::placeholder w-64' />
    </div>
  )
}
