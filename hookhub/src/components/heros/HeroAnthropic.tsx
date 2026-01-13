'use client';

import { useEffect, useState } from 'react';

export default function HeroAnthropic() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated Background - Organic Flowing Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grain Texture Overlay */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Large Organic Blob - Top Right */}
        <div
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[80%] animate-morph-slow"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(217, 119, 87, 0.12) 0%, rgba(217, 119, 87, 0.04) 50%, transparent 70%)',
            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
            filter: 'blur(40px)',
          }}
        />

        {/* Secondary Blob - Bottom Left */}
        <div
          className="absolute -bottom-[30%] -left-[15%] w-[50%] h-[70%] animate-morph-slow-reverse"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(106, 155, 204, 0.1) 0%, rgba(106, 155, 204, 0.03) 50%, transparent 70%)',
            borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
            filter: 'blur(50px)',
            animationDelay: '-5s',
          }}
        />

        {/* Accent Blob - Center */}
        <div
          className="absolute top-[40%] left-[30%] w-[30%] h-[40%] animate-float-subtle"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(120, 140, 93, 0.08) 0%, transparent 60%)',
            borderRadius: '50% 50% 50% 50% / 50% 50% 50% 50%',
            filter: 'blur(60px)',
          }}
        />

        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px),
                              linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 50% at 50% 50%, black 20%, transparent 100%)',
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div
              className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span className="inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-[#d97757]">
                <span className="w-8 h-[2px] bg-[#d97757]" />
                Open Source Community
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`text-[2.75rem] md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] font-bold leading-[1.1] tracking-[-0.02em] transition-all duration-1000 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <span className="block text-[var(--foreground)]">
                Extend Claude Code
              </span>
              <span className="block mt-2">
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#d97757]">
                    with hooks
                  </span>
                  <span
                    className="absolute bottom-2 left-0 w-full h-3 bg-[#d97757]/10 -skew-x-3 animate-highlight-expand"
                    style={{ transformOrigin: 'left' }}
                  />
                </span>
              </span>
            </h1>

            {/* Description */}
            <p
              className={`text-lg md:text-xl text-[var(--slate-light)] leading-relaxed max-w-xl transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              A curated marketplace of community-built hooks that seamlessly integrate
              into your Claude Code workflow. Automate testing, enhance notifications,
              and streamline your development process.
            </p>

            {/* CTA Group */}
            <div
              className={`flex flex-wrap items-center gap-4 pt-4 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <button className="group relative px-8 py-4 bg-[#d97757] text-white font-semibold rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(217,119,87,0.5)] hover:scale-[1.02]">
                <span className="relative z-10 flex items-center gap-2">
                  Explore Hooks
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#c4684a] to-[#d97757] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>

              <button className="group px-8 py-4 text-[var(--foreground)] font-semibold rounded-full border-2 border-[var(--border)] hover:border-[#d97757]/40 transition-all duration-300 hover:bg-[#d97757]/5">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  View on GitHub
                </span>
              </button>
            </div>

            {/* Stats */}
            <div
              className={`flex items-center gap-12 pt-8 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <div className="group">
                <div className="text-3xl md:text-4xl font-bold text-[var(--foreground)] tracking-tight group-hover:text-[#d97757] transition-colors">
                  50+
                </div>
                <div className="text-sm text-[var(--slate-light)] mt-1">
                  Curated Hooks
                </div>
              </div>
              <div className="w-px h-12 bg-[var(--border)]" />
              <div className="group">
                <div className="text-3xl md:text-4xl font-bold text-[var(--foreground)] tracking-tight group-hover:text-[#d97757] transition-colors">
                  1.2k
                </div>
                <div className="text-sm text-[var(--slate-light)] mt-1">
                  Installations
                </div>
              </div>
              <div className="w-px h-12 bg-[var(--border)] hidden sm:block" />
              <div className="group hidden sm:block">
                <div className="text-3xl md:text-4xl font-bold text-[var(--foreground)] tracking-tight group-hover:text-[#d97757] transition-colors">
                  200+
                </div>
                <div className="text-sm text-[var(--slate-light)] mt-1">
                  Contributors
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div
            className={`relative hidden lg:flex items-center justify-center transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          >
            {/* Main Visual Container */}
            <div className="relative w-[420px] h-[420px]">
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 rounded-full border border-[var(--border)] animate-spin-very-slow" />
              <div
                className="absolute inset-4 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0deg, rgba(217, 119, 87, 0.1) 60deg, transparent 120deg)',
                }}
              />

              {/* Orbital Paths */}
              <svg className="absolute inset-0 w-full h-full animate-spin-very-slow" viewBox="0 0 420 420">
                <circle
                  cx="210" cy="210" r="180"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="8 12"
                />
                <circle
                  cx="210" cy="210" r="130"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />
              </svg>

              {/* Floating Hook Cards */}
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 animate-float-card"
                style={{ animationDelay: '0s' }}
              >
                <div className="px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-2xl shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d97757] to-[#c4684a] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--foreground)]">Auto-Lint</div>
                      <div className="text-xs text-[var(--slate-light)]">Pre-commit checks</div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 animate-float-card"
                style={{ animationDelay: '-2s' }}
              >
                <div className="px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-2xl shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6a9bcc] to-[#5a8bbc] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--foreground)]">Notify</div>
                      <div className="text-xs text-[var(--slate-light)]">Slack alerts</div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float-card"
                style={{ animationDelay: '-4s' }}
              >
                <div className="px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-2xl shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#788c5d] to-[#687c4d] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--foreground)]">Speed Test</div>
                      <div className="text-xs text-[var(--slate-light)]">Performance check</div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 animate-float-card"
                style={{ animationDelay: '-6s' }}
              >
                <div className="px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-2xl shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#9b8bb8] to-[#8b7ba8] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--foreground)]">Secrets</div>
                      <div className="text-xs text-[var(--slate-light)]">Env validator</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Hub */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Glow Effect */}
                  <div className="absolute -inset-6 bg-[#d97757]/20 rounded-full blur-2xl animate-pulse-slow" />

                  {/* Main Hub */}
                  <div className="relative w-28 h-28 bg-gradient-to-br from-[#d97757] via-[#e88a6a] to-[#c4684a] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#d97757]/30">
                    <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>

                  {/* Orbiting Dots */}
                  <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '12s' }}>
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#d97757] rounded-full shadow-lg shadow-[#d97757]/50" />
                  </div>
                  <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '15s' }}>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#6a9bcc] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d97757" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6a9bcc" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* Top to center */}
                <line x1="210" y1="70" x2="210" y2="150" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4 4" className="animate-dash" />
                {/* Right to center */}
                <line x1="350" y1="210" x2="270" y2="210" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4 4" className="animate-dash" />
                {/* Bottom to center */}
                <line x1="210" y1="350" x2="210" y2="270" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4 4" className="animate-dash" />
                {/* Left to center */}
                <line x1="70" y1="210" x2="150" y2="210" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4 4" className="animate-dash" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none" />
    </section>
  );
}
