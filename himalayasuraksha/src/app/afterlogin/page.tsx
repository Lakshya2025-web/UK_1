'use client';

import React from 'react';
import Image from 'next/image';

export default function DashboardPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{ backgroundImage: "url('/mountain-bg.jpg')" }}
    >
      {/* Top Navigation */}
      <div className="flex justify-between items-center p-4 backdrop-blur-md bg-transparent border-b border-white/30 text-white">
        <h1 className="text-xl font-bold">Himalaya Suraksha</h1>
        <div className="flex gap-4">
          <button className="px-4 py-1 bg-white/30 hover:bg-white/50 text-black rounded">Dashboard</button>
          <button className="px-4 py-1 bg-white/30 hover:bg-white/50 text-black rounded">Profile</button>
          <button className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded">Logout</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Permanent Sidebar */}
        <div className="w-64 bg-black/30 backdrop-blur-md text-white p-4 border-r border-white/30">
          <h2 className="text-lg font-semibold mb-4">Alerts History</h2>
          <ul className="space-y-2 text-sm">
            <li>🔔 Landslide warning - Oct 3</li>
            <li>🌧️ Heavy rainfall alert - Oct 2</li>
            <li>🧭 Route closure - Oct 1</li>
          </ul>
        </div>

        {/* Live Alerts Section */}
        <div className="flex-1 p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">Live Alerts</h2>
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-6">
            <p className="text-lg mb-4">⚠️ Avalanche risk in northern region. Stay alert and avoid high-altitude trails.</p>
            <div className="flex items-center gap-2">
              <Image src="/alert.jpg" alt="Alert Bell" width={32} height={32} />
              <span className="text-sm">Get active alerts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
