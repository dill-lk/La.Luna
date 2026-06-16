import React from 'react';

const WhyUs = () => {
  const benefits = [
    {
      title: 'No hiring overhead',
      body: 'Skip the time, cost, and risk of building in-house. Get a team that\'s already sharp, aligned, and ready to execute.'
    },
    {
      title: 'Speed by default',
      body: 'No ramp-up cycles. No long onboarding. We plug in fast and start moving immediately.'
    },
    {
      title: 'Backlog, reduced fast',
      body: 'We hit the ground running and clear the queue — shipping meaningful work from day one.'
    },
    {
      title: 'Deep product understanding',
      body: 'Embedded teams see the whole picture. We think in systems, not tickets.'
    },
    {
      title: 'Flexible by design',
      body: 'Scale up, scale down, pivot. We adapt to what your product needs — not the other way around.'
    },
    {
      title: 'Built for iteration',
      body: 'We ship, learn, and improve in tight loops — so your product keeps getting better, fast.'
    }
  ];

  return (
    <section id="whyus" className="py-32 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-8 gap-20">
        <div className="md:col-span-3">
          <h2 className="text-3xl md:text-5xl font-medium leading-tight mb-8">
            I&apos;ve always believed a small, obsessed team can change a product completely
          </h2>
          <p className="text-white/40 italic">Gonçalo Medeiros, Founder</p>
        </div>

        <div className="md:col-span-5 space-y-16">
          <div className="space-y-6 max-w-xl">
            <p className="text-xl text-white/80">
              We believe the best products aren&apos;t built by distant vendors, but by teams that are embedded, aligned, and accountable.
            </p>
            <p className="text-xl text-white/40">
              The old model creates gaps — in context, in speed, in ownership. We close those gaps by working from within. Less handoff, more understanding. Less friction, better products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {benefits.map((benefit) => (
              <div key={benefit.title}>
                <h4 className="text-lg font-medium mb-4">{benefit.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{benefit.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
