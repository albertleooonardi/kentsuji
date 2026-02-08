'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { KentsujiLogo } from '@/components/kentsuji-logo'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({
    hero: false,
    features: false,
    process: false,
    stats: false,
    cta: false,
  })

  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 }
    )

    // Observe all sections
    const sections = ['hero', 'features', 'process', 'stats', 'cta']
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element && observerRef.current) {
        observerRef.current.observe(element)
      }
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  const parallaxOffset = scrollY * 0.5

  return (
    <main className="min-h-screen bg-white">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b-2 border-black bg-white p-6 transition-all duration-300"
        style={{
          transform: scrollY > 50 ? 'translateY(0)' : 'translateY(0)',
          boxShadow: scrollY > 50 ? '0 2px 0 0 rgba(0,0,0,1)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <KentsujiLogo className="text-2xl" />
          <Link href="/login">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center px-8 pt-24 pb-16 border-b-2 border-black relative overflow-hidden"
      >
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              transform: `translateY(${parallaxOffset}px)`,
            }}
          />
        </div>

        <div className={`max-w-6xl w-full space-y-12 relative z-10 transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight animate-fade-in">
              REFINE CHAOS
              <br />
              <span className="inline-block" style={{ animationDelay: '0.2s' }}>INTO CLARITY.</span>
            </h1>

            <p className="text-xl md:text-2xl max-w-2xl leading-tight opacity-0"
              style={{
                animation: 'fadeInUp 0.8s ease-out 0.4s forwards',
              }}
            >
              Transform raw content into polished threads, scripts, and summaries with AI-powered precision.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 opacity-0"
            style={{
              animation: 'fadeInUp 0.8s ease-out 0.6s forwards',
            }}
          >
            <Link href="/login">
              <Button size="lg" className="text-lg px-12 py-6 h-auto">
                Enter Kentsuji →
              </Button>
            </Link>
            <a href="#features">
              <Button size="lg" variant="outline" className="text-lg px-12 py-6 h-auto">
                Learn More
              </Button>
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0"
            style={{
              animation: 'bounce 2s infinite 1s, fadeIn 0.8s ease-out 0.8s forwards',
            }}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="mono text-xs">SCROLL</span>
              <div className="w-[2px] h-12 bg-black"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="min-h-screen py-24 px-8 border-b-2 border-black"
      >
        <div className="max-w-7xl mx-auto">
          <div className={`mb-16 transition-all duration-1000 ${isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">FEATURES</h2>
            <p className="text-xl opacity-60">Brutally simple. Ruthlessly effective.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'AI-Powered',
                desc: 'Transform your content with cutting-edge AI that understands context and nuance.',
                icon: '⚡',
                delay: '0s',
              },
              {
                title: 'Personalized Insights',
                desc: 'Get daily Spark recommendations tailored to your content creation patterns.',
                icon: '🎯',
                delay: '0.2s',
              },
              {
                title: 'Track Progress',
                desc: 'Monitor words processed, content generated, and time saved with detailed analytics.',
                icon: '📊',
                delay: '0.4s',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className={`border-2 border-black p-8 hover:bg-black hover:text-white transition-all duration-300 group ${isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{
                  transitionDelay: feature.delay,
                }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 uppercase">{feature.title}</h3>
                <p className="leading-relaxed opacity-80 group-hover:opacity-100">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        id="process"
        className="py-24 px-8 bg-black text-white border-b-2 border-black"
      >
        <div className="max-w-7xl mx-auto">
          <div className={`mb-16 transition-all duration-1000 ${isVisible.process ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">HOW IT WORKS</h2>
            <p className="text-xl opacity-60">Three steps to content mastery.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-1 border-2 border-white">
            {[
              { step: '01', title: 'Input', desc: 'Paste your raw content, ideas, or drafts.' },
              { step: '02', title: 'Transform', desc: 'AI analyzes and repurposes into your chosen format.' },
              { step: '03', title: 'Deploy', desc: 'Copy polished content ready for immediate use.' },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-8 border-white transition-all duration-700 ${idx < 2 ? 'border-r-2' : ''
                  } ${isVisible.process ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{
                  transitionDelay: `${idx * 0.2}s`,
                }}
              >
                <div className="mono text-sm opacity-60 mb-2">STEP {item.step}</div>
                <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                <p className="opacity-80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        id="stats"
        className="py-24 px-8 border-b-2 border-black"
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible.stats ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-16">KENTSUJI IN NUMBERS</h2>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { number: '1M+', label: 'Words Processed' },
                { number: '50K+', label: 'Content Pieces' },
                { number: '10K+', label: 'Hours Saved' },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`transition-all duration-700 ${isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{
                    transitionDelay: `${idx * 0.15}s`,
                  }}
                >
                  <div className="text-6xl md:text-7xl font-bold mono mb-2">{stat.number}</div>
                  <div className="text-lg opacity-60 uppercase mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        className="min-h-[60vh] flex items-center justify-center px-8 py-24"
      >
        <div className={`max-w-4xl text-center space-y-8 transition-all duration-1000 ${isVisible.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            READY TO TRANSFORM YOUR CONTENT?
          </h2>
          <p className="text-xl md:text-2xl opacity-60">
            Join creators who've already refined their chaos into clarity.
          </p>
          <div className="pt-4">
            <Link href="/login">
              <Button size="lg" className="text-xl px-16 py-8 h-auto">
                Get Started Now →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-black p-8 text-center mono text-sm bg-black text-white">
        <p>BRUTALIST ZEN • AI-POWERED CONTENT REPURPOSING</p>
        <p className="mt-2 opacity-60">© 2026 KENTSUJI. All rights reserved.</p>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </main>
  )
}
