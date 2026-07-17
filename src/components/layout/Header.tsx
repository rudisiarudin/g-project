'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Explore Works', href: '/explore' },
    { name: 'Creators', href: '/creators' },
    { name: 'Creative Fields', href: '/categories' },
    { name: 'Certified Works', href: '/certified' },
    { name: 'About', href: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111111]/95 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image 
            src="/logo.png" 
            alt="G-Project Logo" 
            width={32} 
            height={32} 
            className="object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity" 
          />
          <div className="flex flex-col items-center justify-center pt-0.5">
            <span className="font-logo text-base font-bold tracking-[0.15em] text-white leading-none">
              G-PROJECT
            </span>
            <div className="flex items-center justify-center gap-1.5 mt-1 w-full text-white">
              <div className="h-[1px] bg-white flex-1"></div>
              <span className="font-logo text-[0.45rem] font-bold tracking-[0.2em] leading-none">
                CREATIVE NETWORK
              </span>
              <div className="h-[1px] bg-white flex-1"></div>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`transition-colors hover:text-accent ${
                pathname === link.href ? 'text-accent' : 'text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className="text-white hover:text-accent transition-colors" aria-label="Search">
            <Search className="h-4 w-4" />
          </button>
          <Link href="/login" className="text-sm font-medium text-white hover:text-accent border border-white/20 rounded-full px-5 py-2 transition-colors">
            Log In
          </Link>
          <Link
            href="/join"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-white"
          >
            Join as Creator
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#111111] border-t border-white/10 absolute top-20 left-0 w-full h-[calc(100vh-5rem)] shadow-lg overflow-y-auto z-50">
          <nav className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-white hover:text-accent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-4 flex flex-col space-y-4">
              <Link href="/login" className="text-lg font-medium text-white text-center border border-white/20 rounded-full py-3">
                Log In
              </Link>
              <Link
                href="/join"
                className="rounded-full bg-accent py-3 text-center text-lg font-bold text-primary"
              >
                Join as Creator
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
