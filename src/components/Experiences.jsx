import React from 'react';
import { Leaf, Wind, Armchair, CheckCircle2, Sun, Clock, ArrowRight, MessageCircle  } from 'lucide-react';
 

const experiences = [
  {
    id: 1,
    title: 'Kitchen Garden',
    desc: 'Fresh pudina for your chaas.',
    icon: <Leaf className="h-6 w-6 text-terracotta" />,
  },
  {
    id: 2,
    title: 'Natural Scents',
    desc: 'Raat-rani for peaceful sleep.',
    icon: <Wind className="h-6 w-6 text-terracotta" />,
  },
  {
    id: 3,
    title: 'Living Decor',
    desc: 'Balcony that feels like a resort.',
    icon: <Armchair className="h-6 w-6 text-terracotta" />,
  }
];

export default function Experiences() {
  return (
    <section id="experiences" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* <div className="mb-16 text-center md:text-left">
          <h2 className="font-serif text-3xl font-medium text-forest md:text-5xl">
            Experience, Not Service
          </h2>
          <p className="mt-4 text-charcoal/70">Elevate your daily rituals with curated greenery.</p>
        </div> */}
         <div className="mb-16 max-w-2xl">
              <h2 className="text-3xl font-serif mb-4">No more dying plants or DIY frustration.</h2>
              <p className="text-gray-600">Most urban setups fail due to heat and lack of time. We engineer spaces designed to thrive in the Gujarat climate with minimal effort.</p>
            </div>

        {/* <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {experiences.map((exp) => (
            <div 
              key={exp.id}
              className="group cursor-default rounded-xl border border-terracotta/10 bg-white p-8 transition-all duration-300 ease-premium shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)]"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-sand">
                {exp.icon}
              </div>
              <h3 className="mb-2 font-serif text-2xl font-medium text-forest">
                {exp.title}
              </h3>
              <p className="text-charcoal/80">
                {exp.desc}
              </p>
            </div>
          ))}
        </div> */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Value Props */}
              <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-gray-100">
                <Sun className="w-8 h-8 text-[#D4AF37] mb-4" />
                <h3 className="text-lg font-semibold mb-2">Climate Optimized</h3>
                <p className="text-sm text-gray-600">Plants selected specifically to withstand the Ahmedabad heat, ensuring year-round survival.</p>
              </div>
              
              <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-gray-100">
                <Clock className="w-8 h-8 text-[#D4AF37] mb-4" />
                <h3 className="text-lg font-semibold mb-2">Low Maintenance</h3>
                <p className="text-sm text-gray-600">Designed for busy professionals. Enjoy your space with only 10–15 minutes of care per week.</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-gray-100">
                <CheckCircle2 className="w-8 h-8 text-[#D4AF37] mb-4" />
                <h3 className="text-lg font-semibold mb-2">Done-For-You</h3>
                <p className="text-sm text-gray-600">From 3D design to careful installation in just 3–7 days. We handle everything.</p>
              </div>
            </div>
      </div>
    </section>
  );
}