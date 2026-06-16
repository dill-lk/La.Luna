import React from 'react';
import Image from 'next/image';
import Button from './Button';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-32">
        <nav className="flex flex-col md:flex-row gap-8">
          <Link href="/works" className="text-white/40 hover:text-white transition-colors">Work</Link>
          <Link href="#approach" className="text-white/40 hover:text-white transition-colors">Approach</Link>
          <Link href="#whyus" className="text-white/40 hover:text-white transition-colors">Why Us</Link>
          <Link href="#pricing" className="text-white/40 hover:text-white transition-colors">Pricing</Link>
        </nav>
        
        <div className="flex justify-center">
          <Image src="/icn.svg" alt="verteal" width={32} height={32} />
        </div>

        <div className="flex flex-col md:items-end gap-6">
          <span className="text-white/20 text-sm">© 2026 verteal</span>
          <div className="flex flex-col md:items-end gap-4">
            <Button href="https://cal.com/verteal" variant="light">Schedule your call</Button>
            <a href="mailto:goncalo@verteal.com" className="text-white/40 hover:text-white transition-colors">goncalo@verteal.com</a>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 overflow-hidden">
        <div className="translate-y-1/4">
          <Image 
            src="/logotype-dark.svg" 
            alt="verteal" 
            width={1200} 
            height={200} 
            className="w-full opacity-20"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
