"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-section">
        <div className="flex items-center justify-between py-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-semibold text-white md:text-3xl" style={{ fontFamily: 'var(--font-playfair)'}}>
              Loop
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-white md:flex">
            <Link href="#" className="hover:opacity-90">Home</Link>
            <Link href="#" className="hover:opacity-90">Plan</Link>
            <Link href="#" className="hover:opacity-90">Insights</Link>
            <Link href="#" className="hover:opacity-90">Nudges</Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="#" className="rounded-full px-4 py-2 text-sm text-white/90 ring-1 ring-white/30 hover:bg-white/10">
              Sign in
            </Link>
            <Link href="#" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50">
              Register
            </Link>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-md p-2 text-white md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden">
            <div className="space-y-2 rounded-2xl bg-white/10 p-4 text-white backdrop-blur">
              <Link href="#" className="block px-2 py-2">Home</Link>
              <Link href="#" className="block px-2 py-2">Plan</Link>
              <Link href="#" className="block px-2 py-2">Insights</Link>
              <Link href="#" className="block px-2 py-2">Nudges</Link>
              <div className="flex gap-2 pt-2">
                <Link href="#" className="flex-1 rounded-full px-4 py-2 text-center text-sm ring-1 ring-white/40">Sign in</Link>
                <Link href="#" className="flex-1 rounded-full bg-white px-4 py-2 text-center text-sm font-medium text-rose-700">Register</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
