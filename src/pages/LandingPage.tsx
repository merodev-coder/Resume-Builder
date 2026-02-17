import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Check, Star, Zap, LayoutTemplate, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .fromTo('.hero-badge',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 }
        )
        .fromTo('.hero-word',
          { y: 50, opacity: 0, rotationX: -20 },
          { y: 0, opacity: 1, rotationX: 0, stagger: 0.1, duration: 1 },
          '-=0.4'
        )
        .fromTo('.hero-sub',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo('.hero-cta',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo('.hero-visual',
          { y: 100, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
          '-=0.6'
        );

      // Blob animations removed as elements were deleted

      // Feature cards stagger
      gsap.fromTo('.feature-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          scrollTrigger: {
            trigger: howItWorksRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0D10] text-white selection:bg-indigo-500/30 overflow-x-hidden">
      <Navbar />

      {/* Ambient Background - Removed for cleaner look */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#0B0D10]" />

      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 pt-32 pb-20 px-6 md:px-12 flex flex-col items-center text-center">
        <div className="hero-badge mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-sm font-medium text-indigo-300 tracking-wide">AI-Powered Resume Builder</span>
        </div>

        <h1 className="max-w-5xl mx-auto text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] text-white mb-8">
          <span className="hero-word inline-block">Craft</span>{' '}
          <span className="hero-word inline-block">Your</span>{' '}
          <span className="hero-word inline-block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Future</span>{' '}
          <span className="hero-word inline-block">in</span>{' '}
          <span className="hero-word inline-block">Minutes</span>
        </h1>

        <p className="hero-sub max-w-2xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
          Stand out with professional, AI-enhanced resumes.
          Real-time ATS scoring, intelligent suggestions, and premium templates designed to get you hired.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
          <Button
            size="lg"
            className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-6 text-lg font-medium shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] transition-all hover:scale-105"
            onClick={() => navigate('/signup')}
          >
            Build my resume
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg font-medium backdrop-blur-sm transition-all hover:scale-105"
            onClick={() => navigate('/#features')}
          >
            How it works
          </Button>
        </div>

        {/* macOS Window Preview */}
        <div className="hero-visual mt-20 relative w-full max-w-6xl mx-auto perspective-1000">
          <div className="relative rounded-xl bg-[#1C1C1E] border border-white/10 shadow-2xl overflow-hidden transform rotate-x-12 transition-transform duration-700 hover:rotate-x-0">
            {/* Window Header */}
            <div className="bg-[#2C2C2E]/80 backdrop-blur-md px-4 py-3 border-b border-white/5 flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex-1 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/20 border border-white/5">
                  <span className="text-xs text-gray-400 font-mono">resume-builder.app</span>
                </div>
              </div>
              <div className="w-16" /> {/* Spacer for balance */}
            </div>

            {/* Window Content */}
            <div className="relative aspect-[16/10] bg-[#0F0F12]">
              <img
                src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2400&auto=format&fit=crop"
                alt="Resume Builder Interface"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent opacity-60" />

              {/* Floating UI Elements */}
              <div className="absolute top-1/4 left-1/4 bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl animate-float" style={{ animationDelay: '0s' }}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <Zap className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">AI Assistant</div>
                    <div className="text-xs text-gray-400">Optimizing summary...</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-1/3 right-1/4 bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">ATS Score</div>
                    <div className="text-xs text-gray-400">92/100 Excellent</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Glow */}
          <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl -z-10 rounded-[3rem] opacity-40"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section ref={howItWorksRef} className="relative z-10 py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Everything you need to <span className="text-indigo-400">succeed</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Powerful tools designed to help you build a professional resume in minutes, not hours.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "AI Writer",
                desc: "Generate professional bullet points and summaries instantly with our advanced AI models.",
                color: "indigo"
              },
              {
                icon: LayoutTemplate,
                title: "Smart Templates",
                desc: "Choose from dozens of ATS-friendly templates designed by career experts.",
                color: "purple"
              },
              {
                icon: Check,
                title: "ATS Checker",
                desc: "Real-time analysis to ensure your resume parses correctly by applicant tracking systems.",
                color: "green"
              },
              {
                icon: Share2,
                title: "Instant Export",
                desc: "Download as PDF or share a live link with recruiters in one click.",
                color: "blue"
              },
              {
                icon: Star,
                title: "Cover Letters",
                desc: "Generate tailored cover letters for each job application automatically.",
                color: "amber"
              },
              {
                icon: Sparkles,
                title: "Job Tracking",
                desc: "Keep track of your applications and interview status in one place.",
                color: "rose"
              }
            ].map((feature, i) => (
              <div key={i} className="feature-card group relative p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors backdrop-blur-sm overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-${feature.color}-500/10 blur-[60px] rounded-full group-hover:bg-${feature.color}-500/20 transition-colors`} />

                <div className={`w-12 h-12 rounded-2xl bg-${feature.color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
                </div>

                <h3 className="text-xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 bg-gradient-to-b from-transparent to-black/50">
        <div className="max-w-5xl mx-auto relative rounded-[2.5rem] overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600/20 backdrop-blur-xl border border-white/10" />
          <div className="relative p-12 md:p-24 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Ready to land your dream job?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Join thousands of job seekers who have successfully used ResumeAI to advance their careers.</p>
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90 rounded-full px-10 py-7 text-lg font-medium shadow-xl hover:scale-105 transition-transform"
              onClick={() => navigate('/signup')}
            >
              Get Started for Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 md:px-12 border-t border-white/5 bg-black/40 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <span className="font-semibold text-lg">ResumeAI</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 ResumeAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
