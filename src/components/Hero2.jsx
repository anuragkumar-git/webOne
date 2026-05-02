import React from 'react';
import { CheckCircle2, Sun, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero2() {
  const whatsappNumber = "YOUR_WHATSAPP_NUMBER"; // To be configured
  const whatsappMessage = encodeURIComponent("Hi Van Vaatika, I'm interested in transforming my balcony. I live in Ahmedabad/Gandhinagar.");

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900 selection:bg-[#2C4C3B] selection:text-white">
      
      {/* Premium Minimal Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl font-bold tracking-tight text-[#1A1A1A]">
            Van vaatika.
          </div>
          <a 
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            className="hidden md:flex items-center gap-2 text-sm font-medium text-[#2C4C3B] hover:opacity-80 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            Inquire via WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section: The Lifestyle Upgrade */}
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-24 md:pt-32 md:pb-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2C4C3B]/10 rounded-full text-xs font-semibold text-[#2C4C3B] tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#2C4C3B]"></span>
              Serving Ahmedabad & Gandhinagar
            </div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.1] text-gray-900">
              A lifestyle upgrade <br/>
              <span className="italic text-gray-500">for your balcony.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-md leading-relaxed">
              We transform unused terraces and balconies into premium, low-maintenance green spaces. Done-for-you, from design to installation.
            </p>
            <a 
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-[#1A1A1A] text-white rounded-xl font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Get a Custom Quote <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          
          <div className="flex-1 w-full">
            <div className="aspect-[4/5] w-full bg-gray-200 rounded-2xl shadow-2xl overflow-hidden relative border border-gray-100">
              {/* Placeholder for premium Before/After or Final Transformation image */}
              <img 
                src="https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?auto=format&fit=crop&q=80&w=1200" 
                alt="Premium Balcony Transformation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* The "Why Us" / Problem vs Solution Section */}
        <section className="bg-white py-24 border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-16 max-w-2xl">
              <h2 className="text-3xl font-serif mb-4">No more dying plants or DIY frustration.</h2>
              <p className="text-gray-600">Most urban setups fail due to heat and lack of time. We engineer spaces designed to thrive in the Gujarat climate with minimal effort.</p>
            </div>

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

      </main>
    </div>
  );
}