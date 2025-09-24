'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-purple-700 mb-4">
          Welcome to MirrorVerse 🪞
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Elegant, modern, and handcrafted mirrors to elevate your space.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          At MirrorVerse, we offer a wide selection of premium mirrors — from wall-mounted designs to decorative and full-length standing mirrors. Whether for home, office, or studio, our collection blends function with flawless style.
        </p>
      </section>

      {/* Featured Mirrors */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-purple-600 mb-8">
          Featured Mirror Styles
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Modern Wall Mirror</h3>
            <p className="text-gray-700 text-sm">
              Sleek frameless design perfect for bedrooms and living spaces.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Antique Gold Frame</h3>
            <p className="text-gray-700 text-sm">
              Classic luxury mirror with intricate frame detailing. A timeless piece.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Full-Length Standing Mirror</h3>
            <p className="text-gray-700 text-sm">
              Ideal for dressing rooms and studios. High-reflection glass with sturdy base.
            </p>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-purple-700">
          About MirrorVerse
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Founded in 2020, MirrorVerse is a home décor brand dedicated to designing and delivering mirrors that reflect both beauty and personality. We believe mirrors are more than just functional pieces — they’re a way to express style, open up spaces, and create ambiance. Quality craftsmanship, customer satisfaction, and design-first thinking are at the heart of what we do.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
