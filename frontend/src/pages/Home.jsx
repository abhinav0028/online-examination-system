import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-[30px] left-1/2 -translate-x-1/2 z-50 animate-slide-in-top w-max">
      <div className="glass-nav flex items-center gap-x-8 px-6 py-3">
        {/* Logo */}
        <div className="font-fustat font-bold text-xl text-[#0A0A0A] tracking-tight whitespace-nowrap">
          ExamPortal
        </div>
        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-x-8">
          <a href="#" className="text-[#4A4A4A] hover:text-[#0A0A0A] font-medium text-sm transition-colors whitespace-nowrap">Home</a>
          <a href="#" className="text-[#4A4A4A] hover:text-[#0A0A0A] font-medium text-sm transition-colors whitespace-nowrap">Features</a>
          <a href="#" className="text-[#4A4A4A] hover:text-[#0A0A0A] font-medium text-sm transition-colors whitespace-nowrap">Pricing</a>
          <a href="#" className="text-[#4A4A4A] hover:text-[#0A0A0A] font-medium text-sm transition-colors whitespace-nowrap">Company</a>
        </div>
        {/* CTA */}
        <Link
          to="/login"
          className="flex items-center gap-2 bg-white/60 hover:bg-white/90 border border-black/10 rounded-xl px-5 py-2 font-medium text-[#0A0A0A] text-sm transition-all shadow-sm whitespace-nowrap"
        >
          Sign Up <span className="text-base">→</span>
        </Link>
      </div>
    </nav>
  );
};

const StarIcon = () => (
  <svg className="w-4 h-4" fill="#FF801E" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Ambient Glow — top-left */}
      <div className="absolute top-[-200px] left-[-200px] w-[700px] h-[700px] pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 rounded-full bg-[#60B1FF] blur-[200px] opacity-40"></div>
        <div className="absolute top-[15%] left-[15%] w-[70%] h-[70%] rounded-full bg-[#319AFF] blur-[150px] opacity-30"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <main className="relative z-10 max-w-[1600px] mx-auto px-8 pt-[180px] pb-[120px]">
        <section className="flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* Left: Content */}
          <div className="flex-1 max-w-[660px] animate-fade-up">

            {/* Social Proof Badge */}
            <div className="glass-badge inline-flex items-center gap-2 px-4 py-2 mb-8 shadow-sm">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
              </div>
              <span className="text-sm font-medium text-[#0A0A0A]">
                Rated 4.9/5 by 2,700+ students
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-fustat font-bold text-[75px] leading-[1.05] tracking-[-2px] text-[#0A0A0A] mb-6">
              Work smarter,<br />achieve faster
            </h1>

            {/* Subheadline */}
            <p className="text-[18px] text-[#4A4A4A] leading-relaxed tracking-[-0.5px] max-w-[500px] mb-10">
              Effortlessly manage your exams, collaborate with your team, and achieve your goals with our intuitive online examination platform.
            </p>

            {/* CTA Button */}
            <Link
              to="/register"
              className="glass-cta inline-flex items-center gap-3 px-8 py-4 text-[16px]"
            >
              <span>Get Started Now</span>
              <div className="bg-white/25 rounded-full w-7 h-7 flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </div>

          {/* Right: Glassy Orb Video */}
          <div className="flex-1 flex justify-center items-center relative min-h-[450px]">
            <div className="relative w-full max-w-[600px] aspect-square">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
                style={{
                  mixBlendMode: 'screen',
                  transform: 'scale(1.25)',
                  filter: 'hue-rotate(-55deg) saturate(250%) brightness(1.2) contrast(1.1)',
                }}
              >
                <source src="https://future.co/images/homepage/glassy-orb/orb-purple.webm" type="video/webm" />
              </video>
            </div>
          </div>

        </section>

        {/* Trust / Logo Section */}
        <section className="mt-32 text-center animate-fade-up" style={{ animationDelay: '300ms' }}>
          <p className="text-[#888888] font-medium mb-10 tracking-tight">
            Trusted by Top-tier product companies
          </p>
          <div className="flex flex-wrap justify-center items-center" style={{ gap: '100px' }}>
            {['Notion', 'Linear', 'Vercel', 'Figma', 'Stripe'].map((name) => (
              <div
                key={name}
                className="text-[#888888] font-fustat font-bold text-xl opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-default select-none"
              >
                {name}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

