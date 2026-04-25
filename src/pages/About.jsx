import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

import { useEffect } from 'react';

const About = () => {
  useEffect(() => {
    document.title = 'About | Dojahan';
  }, []);
  return (
    <div className="bg-white text-slate-900">
      <main className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <BackButton title="About Dojahan" />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-heading font-semibold text-black sm:text-5xl">
              A modern luxury destination for refined modest fashion.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-gray-600">
              Dojahan is built around the belief that elegant modest dressing should feel effortless, beautiful, and premium. We design abayas and hijabs with soft silhouettes, luxe details, and polished finishes for women seeking timeless fashion.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[32px] border border-gray-200 bg-gray-50 p-8">
                <h2 className="text-xl font-semibold text-black">Quality Materials</h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">Every piece is crafted from premium fabrics selected for comfort and durability.</p>
              </div>
              <div className="rounded-[32px] border border-gray-200 bg-gray-50 p-8">
                <h2 className="text-xl font-semibold text-black">Timeless Design</h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">Minimal silhouettes and refined accents keep each look modern and elegant.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <img src="/placeholder.jpg" alt="About Dojahan" className="w-full rounded-[32px] object-cover shadow-sm" />
            <div className="rounded-[32px] border border-gray-200 bg-gray-50 p-8">
              <h2 className="text-xl font-semibold text-black">Craftsmanship & Culture</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Our collections are inspired by cultural heritage and modern luxury, bridging modesty with elevated fashion through thoughtful details.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;