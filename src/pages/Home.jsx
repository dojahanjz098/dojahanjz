import { useMemo, useEffect, useState } from 'react';
import { PackageCheck, Truck, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import FloatingSocial from '../components/FloatingSocial';
import LoadingSpinner from '../components/LoadingSpinner';
import { products } from '../data/products';

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Dojahan | Premium Abayas & Hijabs';
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  // Shuffle and display random featured products
  const featuredProducts = useMemo(() => {
    const shuffled = [...products].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 6);
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="bg-white text-slate-900">
      <Hero />

      {/* Trust Features */}
      <section className="bg-white py-12 px-4 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 md:mb-10 text-center">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Why Choose Us</p>
            <h2 className="mt-4 text-2xl font-heading font-semibold text-black md:text-4xl">
              Shop with Confidence
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {[
              { icon: <PackageCheck className="w-8 h-8 md:w-10 md:h-10" />, title: 'Cash on Delivery', desc: 'Pay when your order arrives.' },
              { icon: <Truck className="w-8 h-8 md:w-10 md:h-10" />, title: 'Fast Delivery', desc: 'Quick shipping across Pakistan.' },
              { icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />, title: 'Premium Quality', desc: 'Carefully selected high quality products.' },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 rounded-2xl p-4 md:p-6 text-center shadow-sm hover:shadow-lg transition hover:-translate-y-1"
              >
                <div className="mx-auto mb-3 text-black">{item.icon}</div>
                <h3 className="text-sm md:text-lg font-semibold text-black">{item.title}</h3>
                <p className="mt-1 text-xs md:text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="bg-gray-50 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-8 md:mb-10 text-center">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Featured Products</p>
            <h2 className="mt-4 text-2xl font-heading font-semibold text-black md:text-4xl">
              Luxury abayas & Shawls crafted for modern elegance.
            </h2>
          </div>
          <div className="grid gap-4 md:gap-8 grid-cols-2 md:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <CategorySection />

      <section className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="text-center lg:text-left">
              <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Why Choose Us</p>
              <h2 className="mt-4 text-2xl font-heading font-semibold text-black md:text-4xl">
                A premium brand built for refined modest fashion.
              </h2>
              <p className="mt-4 md:mt-6 max-w-2xl text-sm md:text-base leading-7 md:leading-8 text-gray-600">
                Dojahan offers a seamless luxury experience with tailored silhouettes, elevated fabrics, and elegant details designed to feel comfortable and timeless.
              </p>
            </div>
            <div className="grid gap-3 md:gap-6 grid-cols-2 md:grid-cols-2">
              {[
                { title: 'Superior Quality', description: 'Premium fabrics and careful craftsmanship for every piece.' },
                { title: 'Effortless Luxury', description: 'Minimal silhouettes with polished detailing and soft textures.' },
                { title: 'Thoughtful Service', description: 'A premium shopping experience from browse to delivery.' },
                { title: 'Modern Modesty', description: 'Styles that feel contemporary, refined, and wearable.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl md:rounded-3xl border border-gray-100 bg-gray-50 p-4 md:p-8">
                  <h3 className="text-sm md:text-xl font-semibold text-black">{item.title}</h3>
                  <p className="mt-2 text-[10px] md:text-sm leading-5 md:leading-7 text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <Newsletter />
      <Footer />
      <FloatingSocial />
    </div>
  );
};

export default Home;