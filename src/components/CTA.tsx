import React from 'react';
import Button from './Button';

const CTA = () => {
  return (
    <section id="cta" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-8 gap-16 items-start">
        <div className="md:col-span-3">
          <Button href="https://cal.com/verteal/15min" variant="secondary" target="_blank">
            Let&apos;s work together
          </Button>
          <p className="text-white/40 text-sm mt-4">2 spots left for recurring partnerships</p>
        </div>
        <div className="md:col-span-5">
          <h2 className="text-3xl md:text-5xl font-medium leading-tight">
            Great products come from teams that are close enough to care — and opinionated enough to change things.
          </h2>
        </div>
      </div>
    </section>
  );
};

export default CTA;
