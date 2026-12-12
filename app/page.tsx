// /

"use client";

import Image from "next/image";

export default function Home() {
  return (
    <>
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900" data-testid="header-title">
            About
          </h1>
        </div>
      </header>
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <main>
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <Image className="mx-auto h-60 w-60 rounded-full" src="/logo.jpg" alt="Census App" height="3000" width="3000" data-testid="big-logo" />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">Welcome to Census Registration</h2>
          </div>
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <p>Practice testing the user interface, API and database with fictional census records.</p>
            <p>Use fictional names, addresses and contact details. Never enter real personal information.</p>
            <p>This training application is for local testing only.</p>
          </div>
        </main>
      </div>
    </>
  );
}
