
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { Flip3DKartLogo } from './icons';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#collections', label: 'Collections' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#partners', label: 'Partners' },
  { href: '#events', label: 'Events' },
  { href: '#faq', label: 'FAQ' },
  { href: '#careers', label: 'Careers' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Flip3DKartLogo className="h-8 w-auto" />
          <span className="sr-only">Flip3D Kart</span>
        </Link>
        
        <div className="flex flex-1 items-center justify-end">
          <nav className="hidden md:flex md:gap-6">
            <div className="hidden lg:flex gap-1">
              {navLinks.slice(0, 6).map((link) => (
                <Button variant="link" asChild key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              ))}
            </div>
            <div className="hidden lg:flex gap-1">
               {navLinks.slice(6).map((link) => (
                <Button variant="link" asChild key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              ))}
            </div>
          </nav>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex justify-between items-center mb-4">
                 <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
                    <Flip3DKartLogo className="h-6 w-auto" />
                    <span className="sr-only">Flip3D Kart</span>
                </Link>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-5 w-5"/>
                  <span className="sr-only">Close menu</span>
                </Button>
              </div>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                   <Button variant="ghost" className="justify-start text-lg" asChild key={link.label}>
                    <Link href={link.href} onClick={() => setIsOpen(false)}>
                      {link.label}
                    </Link>
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
