import React from 'react';

export default function LoginPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/mountain-bg.jpg')" }}
    >
      <div className="backdrop-blur-md bg-transparent border border-white/40 rounded-xl shadow-lg p-8 w-full max-w-md text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Login Form</h2>
        <form className="space-y-4">
          <div>
            <label className="block mb-1 text-sm">Enter your email</label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded bg-transparent border border-white/30 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm">Enter your password</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded bg-transparent border border-white/30 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-white" />
              Remember me
            </label>
            <a href="#" className="underline hover:text-gray-200">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-white/40 hover:bg-white/60 text-black font-semibold rounded transition"
          >
            Log In
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          {`Don't have an account? `}
          <a href="#" className="underline hover:text-gray-200">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
