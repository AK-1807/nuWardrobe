'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import { useState } from 'react'
import { FaHeart, FaShoppingBag, FaUser, FaBars, FaTimes } from 'react-icons/fa'
import useUser from '../../hooks/useUser';

const categories = [
  { name: 'Men', path: '/men' },
  { name: 'Women', path: '/women' },
]

export default function Index() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const user = useUser();
  

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="#" >  
              <i className="fa-solid fa-bars"></i>
            </Link>
            {categories.map(({ name, path }) => (
              <Link
                key={path}
                href={path}
                className={`text-sm font-medium ${
                  pathname === path
                    ? 'text-red-600 underline underline-offset-4'
                    : 'text-gray-700 hover:text-red-600'
                }`}
              >
                {name}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-red-600">
              <Image src="/non-member-logo2.gif" alt="logo" width={85} height={54}/>
            </Link>
          </div>

  
          {/* Search + Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <div>
              <input
                type="text"
                placeholder="Search"
                className="px-3 py-1 border border-gray-300 rounded-md text-sm w-48"
              />
            </div>
            <div>
              <FaHeart className="text-gray-600 hover:text-red-600 cursor-pointer" />
            </div>
            <div><Link href="/cart"><FaShoppingBag className="text-gray-600 hover:text-red-600 cursor-pointer" /></Link></div>
            <div className="flex flex-wrap justify-center">
              <Link href={`${user ? '/dashboard' :`/auth/login?redirect=${pathname}`}`}><FaUser className="text-gray-600 hover:text-red-600 cursor-pointer" /></Link>
              {
                user? ( <span className='block w-full text-center text-[12px] font-[800]'>Welcome, {user.name}</span>) : ""
              }
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? (
                <FaTimes className="text-xl text-gray-700" />
              ) : (
                <FaBars className="text-xl text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4">
          <nav className="flex flex-col space-y-2">
            {categories.map(({ name, path }) => (
              <Link
                key={path}
                href={path}
                className={`text-base font-medium ${
                  pathname === path
                    ? 'text-red-600 underline underline-offset-4'
                    : 'text-gray-700 hover:text-red-600'
                }`}
              >
                {name}
              </Link>
            ))}
          </nav>
          <input
            type="text"
            placeholder="Search"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
          <div className="flex justify-around text-xl text-gray-700">
            <FaHeart className="hover:text-red-600" />
            <FaShoppingBag className="hover:text-red-600" />
            <Link href='/auth/login'><FaUser className="hover:text-red-600" /></Link>
          </div>
        </div>  
      )}
    </header>
  )
}
