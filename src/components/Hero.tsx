import React from 'react';
import Button from './Button';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 max-w-7xl mx-auto">
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-8 max-w-5xl leading-[1.1]">
          Embedded digital team <br />
          <span className="text-white/40">for SaaS, mobile, web & branding</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed">
          We don&apos;t work for your team — we become part of it.<br />
          Then we build, refine, and evolve your product from the inside out.
        </p>

        <div>
          <Button href="#approach">Learn our approach</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-8 gap-8 mt-20 pt-10 border-t border-white/10">
        <div className="md:col-span-3">
          <p className="text-sm text-white/40 uppercase tracking-widest mb-2">Opinionated creative technology studio</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-sm text-white/40 uppercase tracking-widest mb-2">Global Impact</p>
          <p className="text-sm">Porto, Portugal</p>
        </div>
        <div className="md:col-span-3 flex justify-between items-end">
           <div className="flex gap-4">
             <video 
               src="/websites.mp4" 
               autoPlay 
               loop 
               muted 
               playsInline 
               className="w-24 h-12 object-cover rounded"
             />
             <ul className="flex gap-4 text-xs text-white/60 uppercase tracking-widest">
                <li>SaaS</li>
                <li>Mobile</li>
                <li>Web</li>
                <li>Branding</li>
             </ul>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
