import React from 'react'
import { FiChevronRight, FiUser, FiBell, FiLogOut, FiSettings } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Search from './Search';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navigation() {
    const [search, setSearch] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { user, loading } = useAuth();
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLogout = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/logout', {
                method: 'POST',
                credentials: 'include', // Important for cookies/sessions
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (response.ok) {
                // Clear local user state or redirect
                window.location.reload(); // Or use your auth context logout method
            } else {
                console.error('Logout failed');
            }
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <div className='container mx-auto border-b-2 border-gray-200 flex items-center px-4 justify-between'>
            <div className='flex items-center'>
                <img src="/logo.png" alt="logo" className='h-7 my-5' />
                <FiChevronRight />
                <Link to="/employee" className='ml-2 mr-2 '> Employee</Link>
            </div>
            <div className='flex items-center gap-2 p-2'>
                <Search setValue={setSearch} value={search} />
                <FiBell />
                <div className='h-8 bg-gray-100 w-[1px] rounded-sm'></div>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-2 hover:bg-gray-50 rounded-lg p-1 transition-colors"
                    >
                        <span className="text-sm font-medium">{user.name}</span>
                        <div className='p-2 rounded-full bg-gray-100 flex justify-center items-center gap-2 hover:bg-gray-200 transition-colors'>
                            <FiUser size={16} />
                        </div>
                    </button>

                    {/* Dropdown Menu */}
                    {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                            <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100">
                                Signed in as <br />
                                <span className="font-medium text-gray-700">{user.name}</span>
                            </div>

                            <Link
                                to="/profile"
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                                onClick={() => setDropdownOpen(false)}
                            >
                                <FiSettings className="mr-2" size={14} />
                                Profile Settings
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                            >
                                <FiLogOut className="mr-2" size={14} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}