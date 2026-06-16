import React from 'react';
import Button from './Button';

const Approach = () => {
  const steps = [
    {
      number: '01',
      title: 'Schedule your call',
      description: 'A quick, honest conversation — no pitch decks, no fluff. We learn your product, your goals, and where we can move the needle fastest.'
    },
    {
      number: '02',
      title: 'Subscribe to the plan',
      description: 'Pick a plan that fits where you are today. No lock-in, no long contracts — we earn your trust month over month by actually delivering.'
    },
    {
      number: '03',
      title: 'We ship in iterations',
      description: 'We embed, prioritize, and start moving fast. Weekly cycles, tight feedback loops, real output — not status updates and slide decks.'
    },
    {
      number: '04',
      title: 'Repeat',
      description: "The longer we're in, the sharper we get. Every cycle we understand your product deeper, move faster, and raise the bar on what we ship."
    }
  ];

  return (
    <section id="approach" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-8 gap-12 mb-24">
        <div className="md:col-span-2">
          <ul className="space-y-4">
            <li className="text-4xl font-medium">Creative</li>
            <li className="text-4xl font-medium text-white/20">Opinionated</li>
            <li className="text-4xl font-medium text-white/20">Operators</li>
          </ul>
        </div>
        <div className="md:col-span-6">
          <h2 className="text-3xl md:text-5xl font-medium leading-tight">
            At verteal, we operate as an extension of your team — <br />
            not observers, operators. We embed, take ownership, and <br />
            push your product further than internal teams typically can.
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {steps.map((step) => (
          <div key={step.number} className="bg-[#111] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
            <div className="flex items-start justify-between mb-12">
              <span className="text-sm text-white/30 font-mono">{step.number}</span>
              <h3 className="text-xl font-medium">{step.title}</h3>
            </div>
            <p className="text-white/60 leading-relaxed text-sm">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Button href="https://cal.com/verteal/15min" variant="secondary" target="_blank">
          Schedule your call
        </Button>
      </div>
    </section>
  );
};

export default Approach;
