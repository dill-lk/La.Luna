import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Work = () => {
  const projects = [
    {
      title: 'Mal AI',
      subtitle: 'Islamic finance',
      category: 'Brand exploration & identity',
      image: '/malai-card.webp',
      link: '/work/mal-ai'
    },
    {
      title: 'NR8 Global',
      subtitle: 'Creative Studio',
      category: 'Web Design & Dev.',
      image: '/nr8-banner.webp',
      link: '/work/nr8'
    },
    {
      title: 'Ringed',
      subtitle: 'Marriage & dating',
      category: 'Product design · iOS & Android',
      image: '/ringed-banner.webp',
      link: '/work/ringed'
    },
    {
      title: 'DrinkLust',
      subtitle: 'Wellness & intimacy',
      category: 'Brand, e-commerce & 3D',
      image: '/drinklust-banner.webp',
      link: '/work/drinklust'
    }
  ];

  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-8 gap-8 mb-20 items-end">
        <div className="md:col-span-5">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight">Selected Work</h2>
        </div>
        <div className="md:col-span-3">
          <p className="text-white/40 text-sm">
            More of our work are dashboards and on-going projects that we can&apos;t build full case studies for
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project) => (
          <Link key={project.title} href={project.link} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#111] mb-6">
              <Image 
                src={project.image} 
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-medium mb-1">
                  {project.title} <span className="text-white/40">— {project.subtitle}</span>
                </h3>
                <p className="text-white/40 text-sm">{project.category}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center transition-colors group-hover:bg-[#ff4d2e]">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.0208 3.41421L1.41421 12.0208L0 10.6066L8.60659 2H1.02082V0H12.0208V11H10.0208V3.41421Z" fill="black"></path>
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-16 text-center">
         <Link href="/works" className="text-white/40 hover:text-white transition-colors border-b border-white/20 pb-1">View all</Link>
      </div>
    </section>
  );
};

export default Work;
