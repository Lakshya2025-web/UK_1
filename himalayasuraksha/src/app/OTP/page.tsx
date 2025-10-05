import React from 'react';

export default function OTPPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/mountain-bg.jpg')" }}
    >
      <div className="backdrop-blur-md bg-transparent border border-white/40 rounded-xl shadow-lg p-8 w-full max-w-md text-white text-center">
        <h2 className="text-2xl font-bold mb-6">OTP Verification</h2>
        <p className="mb-4 text-sm">Welcome to <span className="font-semibold">Himalaya Suraksha</span></p>
        <form className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-left">Enter OTP</label>
            <input
              type="text"
              maxLength={6}
              className="w-full px-4 py-2 rounded bg-transparent border border-white/30 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white text-center tracking-widest"
              placeholder="123456"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-white/40 hover:bg-white/60 text-black font-semibold rounded transition"
          >
            Verify OTP
          </button>
        </form>
        <p className="mt-4 text-sm">
          {`Didn't receive the code?`} <a href="#" className="underline hover:text-gray-200">Resend OTP</a>
        </p>
      </div>
    </div>
  );
}
