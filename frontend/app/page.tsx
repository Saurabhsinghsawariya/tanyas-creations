// frontend/app/page.tsx
'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('Connecting to API...');

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      setMessage('Error: NEXT_PUBLIC_API_URL is not set.');
      return;
    }

    // Note: Using the base route '/' which we defined in Express
    fetch(apiUrl) 
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => {
        console.error(err);
        setMessage('Failed to connect to backend API at ' + apiUrl);
      });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Tanya's Creations - Frontend</h1>
      <p className="text-xl p-4 border border-blue-500 bg-white shadow-lg">
        Backend API Status: **{message}**
      </p>
    </main>
  );
}