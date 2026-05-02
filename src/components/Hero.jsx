import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 text-center md:min-h-[75vh]">
      {/* Absolute positioning for a full-bleed background image with an overlay */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img 
          src="https://static.vecteezy.com/system/resources/thumbnails/051/264/275/small/sunlit-urban-loft-with-lush-indoor-plants-for-interior-design-inspiration-photo.jpg" 
          alt="Sunlit balcony with lush green plants in a modern home" 
          className="h-full w-full object-cover opacity-90"
        />
        {/* Soft gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-linear-to-b from-sand/40 to-sand/95"></div>
      </div>

      <div className="max-w-3xl space-y-6">
        <h1 className="font-serif text-4xl font-semibold leading-tight text-forest md:text-6xl">
          Bring Van Into Your Vatika
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-charcoal/80 md:text-xl">
          We design plant experiences for health, food & calm. Not just gardening.
        </p>
        
        <div className="pt-4">
          <button className="group relative inline-flex items-center justify-center gap-2 rounded bg-marigold px-8 py-4 text-base font-semibold text-charcoal transition-all duration-300 ease-premium hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(244,162,97,0.3)] active:translate-y-0.5">
            Book Free Home Nature Audit
          </button>
        </div>

        {/* Risk Reversal & Social Proof */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2 text-sm text-charcoal/70 md:flex-row md:gap-4">
          <span className="flex items-center gap-1">
            <ShieldCheck size={16} className="text-forest" />
            60-Day Plant Health Promise
          </span>
          <span className="hidden md:inline">•</span>
          <span>Trusted by 200+ families in Ahmedabad</span>
        </div>
      </div>
    </section>
  );
}