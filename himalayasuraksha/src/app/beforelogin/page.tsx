'use client';

import React from 'react';

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center text-white"
      style={{ backgroundImage: "url('/mountain-bg.jpg')" }}
    >
      {/* Hero Section */}
      <div className="backdrop-blur-md bg-black/30 border border-white/30 rounded-xl shadow-lg p-8 w-full max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Himalaya Suraksha</h1>
        <p className="text-lg mb-6">Your trusted companion for mountain safety and real-time alerts.</p>
        <div className="flex justify-center gap-4">
          <a href="/signup" className="px-6 py-2 bg-white/30 hover:bg-white/50 text-black font-semibold rounded transition">Sign Up</a>
          <a href="/login" className="px-6 py-2 bg-white/30 hover:bg-white/50 text-black font-semibold rounded transition">Log In</a>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="mt-16 w-full max-w-4xl px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">What Our Users Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg p-4">
            <p className="text-sm">“Himalaya Suraksha helped us avoid a landslide during our trek. Real-time alerts saved our lives!”</p>
            <span className="block mt-2 text-xs text-gray-200">— Rohan, Trekker</span>
          </div>
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg p-4">
            <p className="text-sm">“The UI is stunning and the alerts are accurate. A must-have for every mountain traveler.”</p>
            <span className="block mt-2 text-xs text-gray-200">— Meera, Photographer</span>
          </div>
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg p-4">
            <p className="text-sm">“I use it to plan safe routes for my hiking group. The alert history is super helpful.”</p>
            <span className="block mt-2 text-xs text-gray-200">— Arjun, Guide</span>
          </div>
        </div>
      </div>
    </div>
  );
}