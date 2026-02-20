"use client";

import { useState } from "react";

export default function Home() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-black text-white min-h-screen">

      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800 sticky top-0 bg-black z-50">
        <h1 className="text-2xl font-bold text-amber-400">Luxury Scents</h1>
        <div className="space-x-6 hidden md:block">
          <a href="#home" className="hover:text-amber-400">Home</a>
          <a href="#products" className="hover:text-amber-400">Products</a>
          <a href="#about" className="hover:text-amber-400">About</a>
          <a href="#contact" className="hover:text-amber-400">Contact</a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section id="home" className="flex flex-col items-center justify-center text-center px-6 py-24 bg-linear-to-r from-black via-gray-900 to-black">
        <h2 className="text-5xl font-bold text-amber-400 mb-6">
          Discover Your Signature Fragrance
        </h2>
        <p className="text-gray-300 max-w-2xl mb-8">
          Premium long-lasting perfumes crafted for elegance and confidence.
          Make your personality unforgettable with Luxury Scents.
        </p>
        <a
          href="#products"
          className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 rounded-lg font-semibold"
        >
          Buy Now
        </a>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section id="products" className="px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-amber-400 mb-14">
          Our Collection
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {/* Product 1 */}
          <div className="bg-gray-900 p-8 rounded-xl text-center hover:scale-105 transition">
            <div className="w-20 h-20 mx-auto bg-amber-500 rounded-full mb-6"></div>
            <h3 className="text-xl font-semibold mb-2">Royal Oud</h3>
            <p className="text-gray-400 mb-4">Rich & Powerful Aroma</p>
            <p className="text-amber-400 font-bold mb-6">Rs. 6,500</p>
            <button className="w-full bg-amber-500 hover:bg-amber-600 text-black py-2 rounded">
              Buy Now
            </button>
          </div>

          {/* Product 2 */}
          <div className="bg-gray-900 p-8 rounded-xl text-center hover:scale-105 transition">
            <div className="w-20 h-20 mx-auto bg-amber-500 rounded-full mb-6"></div>
            <h3 className="text-xl font-semibold mb-2">Midnight Rose</h3>
            <p className="text-gray-400 mb-4">Soft & Romantic Fragrance</p>
            <p className="text-amber-400 font-bold mb-6">Rs. 5,200</p>
            <button className="w-full bg-amber-500 hover:bg-amber-600 text-black py-2 rounded">
              Buy Now
            </button>
          </div>

          {/* Product 3 */}
          <div className="bg-gray-900 p-8 rounded-xl text-center hover:scale-105 transition">
            <div className="w-20 h-20 mx-auto bg-amber-500 rounded-full mb-6"></div>
            <h3 className="text-xl font-semibold mb-2">Ocean Breeze</h3>
            <p className="text-gray-400 mb-4">Fresh & Energetic Scent</p>
            <p className="text-amber-400 font-bold mb-6">Rs. 5,800</p>
            <button className="w-full bg-amber-500 hover:bg-amber-600 text-black py-2 rounded">
              Buy Now
            </button>
          </div>

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="bg-gray-900 px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-amber-400 mb-6">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-300">
          Luxury Scents is a premium perfume brand providing high-quality,
          long-lasting fragrances inspired by international luxury standards.
          Our mission is to deliver elegance, confidence, and luxury in every bottle.
        </p>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">
          Contact Us
        </h2>

        <div className="max-w-xl mx-auto">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 mb-4 rounded bg-gray-900 border border-gray-700"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 mb-4 rounded bg-gray-900 border border-gray-700"
          />

          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 mb-4 rounded bg-gray-900 border border-gray-700"
          ></textarea>

          <button
            onClick={() => setSent(true)}
            className="w-full bg-amber-500 hover:bg-amber-600 text-black py-3 rounded font-semibold"
          >
            Send Message
          </button>

          {sent && (
            <p className="text-green-400 text-center mt-4">
              Message Sent Successfully ✔
            </p>
          )}

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-center py-6 border-t border-gray-800">
        <p className="text-gray-400">
          © 2026 Luxury Scents — All Rights Reserved
        </p>
      </footer>

    </main>
  );
}