import React from 'react';
import Button from './Button';

const Pricing = () => {
  const plans = [
    {
      label: 'ON-GOING',
      price: '€3,000',
      items: [
        'Design & development, every sprint',
        'Weekly planning & review call',
        'Async-first collaboration',
        'Iterative feature delivery',
        'Bug fixes & improvements',
        'Pause or cancel anytime'
      ],
      recommended: false
    },
    {
      label: 'EMBEDDED',
      price: '€5,000',
      items: [
        'Design & development, full throttle',
        'Priority queue — your work ships first',
        'Calls scheduled around the work',
        'Two parallel workstreams',
        '48h average turnaround',
        'Pause or cancel anytime'
      ],
      recommended: true
    },
    {
      label: 'ONE-OFF',
      price: 'Custom',
      items: [],
      oneOff: true
    }
  ];

  const faqs = [
    'Do you only work on existing products?',
    'How quickly can you start?',
    'What does the monthly retainer include?',
    'Can I pause or cancel anytime?'
  ];

  return (
    <section id="pricing" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-8 gap-16 mb-24">
        <div className="md:col-span-4">
          <h2 className="text-4xl md:text-6xl font-medium leading-tight mb-8">
            Built for momentum, <br />
            not contracts.
          </h2>
          <p className="text-white/40 text-lg max-w-md mb-12">
            If you have a clear vision for your product, many partnerships start with a project and evolve into ongoing collaboration.
          </p>
          <Button href="https://cal.com/verteal/15min" variant="dark">Book 15 min call</Button>
        </div>

        <div className="md:col-span-4 grid grid-cols-1 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.label} 
              className={`p-8 rounded-3xl border ${plan.recommended ? 'bg-white text-black border-transparent' : 'bg-[#111] border-white/5 text-white'} relative`}
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className={`text-xs font-mono px-2 py-1 rounded ${plan.recommended ? 'bg-black text-white' : 'bg-white/10 text-white/40'}`}>
                    {plan.label}
                  </span>
                  <h3 className="text-3xl font-medium mt-4">{plan.price}</h3>
                </div>
                {plan.recommended && <span className="text-[10px] bg-[#ff4d2e] text-white px-2 py-1 rounded-full">RECOMMENDED</span>}
              </div>

              {!plan.oneOff && (
                <ul className="space-y-4 mb-10">
                  {plan.items.map((item) => (
                    <li key={item} className={`text-sm ${plan.recommended ? 'text-black/60' : 'text-white/40'} flex items-center gap-2`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <Button 
                href="https://cal.com/verteal/15min" 
                variant={plan.recommended ? 'light' : 'secondary'}
                className="w-full justify-center"
              >
                Book your call
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-8 gap-8 border-t border-white/10 pt-24">
         <div className="md:col-span-4" />
         <div className="md:col-span-4 space-y-4">
           {faqs.map((faq) => (
             <div key={faq} className="flex justify-between items-center py-6 border-b border-white/5 cursor-pointer group">
               <span className="text-lg group-hover:text-white/60 transition-colors">{faq}</span>
               <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-white/40 group-hover:rotate-45 transition-transform">
                 <path d="M7 0V14M0 7H14" stroke="currentColor" strokeWidth="1.5"></path>
               </svg>
             </div>
           ))}
           <p className="text-white/40 text-sm mt-8">
             If you still have questions, <a href="#" className="text-white underline">schedule your call</a>, no compromise
           </p>
         </div>
      </div>
    </section>
  );
};

export default Pricing;
