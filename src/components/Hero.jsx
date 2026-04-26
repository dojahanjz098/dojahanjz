import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative h-screen md:min-h-screen w-full flex items-center overflow-hidden bg-gray-900">
      {/* Full Background Video */}
      <video
        autoPlay={true}
        muted={true}
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark readability overlay */}
      <div className="absolute inset-0 bg-black/55 z-10" />

      <div className={`relative z-20 mx-auto max-w-7xl px-6 lg:px-8 w-full transition-all duration-[2000ms] ease-out font-montserrat ${mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-105'}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          {/* Left Side Content */}
          <div className="max-w-2xl space-y-6 md:space-y-8 text-center lg:text-left">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.5em] text-white/90 font-medium">Luxury Modest Fashion</p>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.1]">
              Elegant Modest Fashion <br className="hidden md:block" /> for Every Woman
            </h1>
            <p className="text-sm md:text-lg leading-relaxed text-gray-200 max-w-xl mx-auto lg:mx-0">
              Dojahan is all about simple, modest fashion. We make abayas using Turkish, Irani and Nida fabric that feels comfortable and looks beautiful for everyday wear.
              We also offer pure wool shawls, keeping a traditional touch while making sure they’re warm and easy to style.
              Our focus is just to give you good quality, clean designs, and pieces you can wear again and again.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start pt-4">
              <a href="/shop" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition hover:bg-gray-100 shadow-lg">
                Shop Now
              </a>
              <a href="#collections" className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                Explore Collection
              </a>
            </div>
          </div>

          {/* Right Side - Premium Image Cards */}
          <div className="hidden md:grid gap-4 md:gap-6 grid-cols-2 lg:w-[500px]">
            {/* Luxury Abaya Card */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/Black Abaya with Black Work(1).webp"
                alt="Luxury Abaya"
                className="w-full h-96 object-cover transition duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25" />
              <h3 className="absolute bottom-3 left-3 text-white font-semibold">Luxury Abaya</h3>
            </div>
            <div className="space-y-4 md:space-y-6">
              {/* Premium Style Card */}
              <div className="group relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/Blue Embroidered(1).webp"
                  alt="Premium Style"
                  className="w-full h-44 object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25" />
                <h3 className="absolute bottom-3 left-3 text-white font-semibold">Premium Style</h3>
              </div>
              {/* Elegant Kaftan Card */}
              <div className="group relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/Turkish Kaaftan Abaya(1).webp"
                  alt="Elegant Kaftan"
                  className="w-full h-44 object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25" />
                <h3 className="absolute bottom-3 left-3 text-white font-semibold">Elegant Kaftan</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;