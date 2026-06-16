import React from 'react';

const Stats = () => {
  const stats = [
    { value: '$250M+', label: 'Raised capital by our clients' },
    { value: '-65%', label: 'Backlog in under 8 weeks' },
    { value: '3x', label: 'Faster product iteration' },
    { value: '300+', label: 'Features delivered' }
  ];

  return (
    <section id="stats" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#111] p-12 rounded-3xl border border-white/5 flex flex-col items-center text-center">
            <h3 className="text-5xl font-medium mb-4">{stat.value}</h3>
            <p className="text-white/40 text-sm max-w-[150px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
