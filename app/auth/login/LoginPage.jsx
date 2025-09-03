'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const searchParams = useSearchParams();
  const router = useRouter();
  
   const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch('https://dev-nuwardrobe.pantheonsite.io/wp-json/custom/v1/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const data = await res.json();
    // console.log(data)
    if (res.ok) {
      localStorage.setItem('user', JSON.stringify({
        token: data.token,
        email: data.user_email,
        name: data.user_display_name,
      }));
      setMessage('Login successful!');
      // console.log(searchParams)
      const redirectPath = searchParams.get('redirect') || '/';
      // router.push(redirectPath);
      window.location.href = redirectPath
    } else {
      setMessage(data.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-800">Login</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        Login
      </button>
      {message ? (<p>{message}</p>) : ""}

      <p className="text-sm text-center text-gray-600">
        Don't have an account?{' '}
        <Link href="/auth/register" className="text-blue-600 hover:underline">
          Register
        </Link>
      </p>
    </form>
  );
}
