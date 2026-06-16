import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'light' | 'secondary' | 'dark';
  className?: string;
  target?: string;
  rel?: string;
}

const Button: React.FC<ButtonProps> = ({ href, children, variant = 'light', className = '', target, rel }) => {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');
  
  const content = (
    <>
      <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 group 
        ${variant === 'light' ? 'bg-white text-black hover:bg-white/90' : 
          variant === 'secondary' ? 'bg-[#e0e0e0] text-black hover:bg-[#d0d0d0]' : 
          'bg-[#1a1a1a] text-white border border-white/10 hover:border-white/20'} 
        ${className}`}>
        
        <div className="relative overflow-hidden h-6 flex items-center mr-4">
          <div className="flex flex-col transition-transform duration-500 ease-in-out group-hover:-translateY-full">
            <span className="whitespace-nowrap">{children}</span>
            <span className="whitespace-nowrap absolute top-full">{children}</span>
          </div>
        </div>

        <div className="relative w-4 h-4 overflow-hidden">
          <div className="flex flex-col transition-transform duration-500 ease-in-out group-hover:-translateY-full group-hover:translate-x-full absolute -left-4 top-4">
             <ArrowIcon color={variant === 'dark' ? 'white' : '#ff4d2e'} />
          </div>
          <div className="transition-all duration-500 ease-in-out group-hover:-translateY-full group-hover:translate-x-full">
             <ArrowIcon color={variant === 'dark' ? 'white' : '#ff4d2e'} />
          </div>
          <div className="absolute -bottom-4 -left-4 transition-all duration-500 ease-in-out group-hover:-translateY-8 group-hover:translate-x-8">
             <ArrowIcon color={variant === 'dark' ? 'white' : '#ff4d2e'} />
          </div>
        </div>
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a href={href} target={target} rel={rel} className="inline-block no-underline">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className="inline-block no-underline">
      {content}
    </Link>
  );
};

const ArrowIcon = ({ color = '#ff4d2e' }: { color?: string }) => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M10.0208 3.41421L1.41421 12.0208L0 10.6066L8.60659 2H1.02082V0H12.0208V11H10.0208V3.41421Z" fill={color}></path>
  </svg>
);

export default Button;
