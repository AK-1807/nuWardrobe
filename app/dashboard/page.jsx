'use client'
import Link from 'next/link'
import React from 'react'

export default function Page() {

    const handleLogout = (e) => {
        e.preventDefault()
        localStorage.removeItem('user')
        window.location.href = '/auth/login'
    }
    
  return (
    <div className="pt-[40px]">
        <div className="container">
            <Link href="/" onClick={handleLogout} >Logout </Link>
        </div>
      
    </div>
  )
}
