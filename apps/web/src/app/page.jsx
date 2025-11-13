import { useState } from "react";
import {
  Shield,
  Zap,
  Users,
  Building,
  CheckCircle,
  Star,
  ArrowRight,
  Globe,
  Lock,
  Brain,
} from "lucide-react";

export default function LandingPage() {
  const [activeFeature, setActiveFeature] = useState("protection");

  const features = [
    {
      key: "protection",
      icon: Shield,
      title: "Real-time Protection",
      description:
        "AI-powered threat detection blocks phishing, malware, and suspicious websites instantly.",
    },
    {
      key: "ai",
      icon: Brain,
      title: "Smart AI Analysis",
      description:
        "Advanced machine learning algorithms analyze threats and provide clear explanations.",
    },
    {
      key: "privacy",
      icon: Lock,
      title: "Privacy Focused",
      description:
        "Your browsing data stays private. We only analyze URLs, not your personal information.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "IT Director",
      company: "TechCorp Inc.",
      content:
        "SafeSurf AI has reduced our security incidents by 90%. The AI explanations help our team understand threats better.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Parent",
      company: "Family User",
      content:
        "Finally, a security solution that's easy to understand. My kids are safer online, and I have peace of mind.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3F3F3] to-[#E8E8E8] dark:from-[#0A0A0A] dark:to-[#1A1A1A]">
      {/* Header */}
      <header className="bg-white/80 dark:bg-[#1A1A1A]/80 backdrop-blur-sm border-b border-[#E4E4E4] dark:border-[#333333] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#206EFF] rounded-lg flex items-center justify-center">
                <Shield size={20} className="text-white" />
              </div>
              <div className="text-xl font-bold text-[#2B2B2B] dark:text-white font-sora">
                SafeSurf AI
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white font-inter transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white font-inter transition-colors"
              >
                Pricing
              </a>
              <a
                href="/business"
                className="text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white font-inter transition-colors"
              >
                Business
              </a>
            </nav>
            <div className="flex items-center gap-3">
              <a
                href="/account/signin"
                className="px-4 py-2 text-[#2B2B2B] dark:text-white hover:text-[#206EFF] font-medium transition-colors font-inter"
              >
                Sign In
              </a>
              <a
                href="/account/signup"
                className="px-4 py-2 bg-[#206EFF] hover:bg-[#1E5BCC] text-white rounded-lg font-medium transition-colors font-inter"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#206EFF]/10 border border-[#206EFF]/20 rounded-full mb-8">
            <Zap size={16} className="text-[#206EFF]" />
            <span className="text-sm font-medium text-[#206EFF] font-inter">
              AI-Powered Security
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-[#2B2B2B] dark:text-white mb-6 font-sora">
            Browse the Web
            <br />
            <span className="text-[#206EFF]">Safely & Smartly</span>
          </h1>

          <p className="text-xl text-[#7F7F7F] dark:text-[#AAAAAA] mb-12 max-w-3xl mx-auto font-inter">
            SafeSurf AI protects you from phishing, malware, and online threats
            with intelligent AI that explains every danger in plain language.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="/account/signup"
              className="flex items-center gap-2 px-8 py-4 bg-[#206EFF] hover:bg-[#1E5BCC] text-white rounded-xl font-semibold transition-all duration-200 active:scale-[0.99] font-inter"
            >
              Get SafeSurf AI Free
              <ArrowRight size={20} />
            </a>
            <a
              href="/demo"
              className="flex items-center gap-2 px-8 py-4 border border-[#D9D9D9] dark:border-[#404040] text-[#2B2B2B] dark:text-white rounded-xl font-semibold hover:border-[#206EFF]/50 transition-all duration-200 font-inter"
            >
              <Globe size={20} />
              View Extension Demo
            </a>
          </div>

          {/* Extension Preview */}
          <div className="relative max-w-md mx-auto">
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E4E4E4] dark:border-[#333333] shadow-2xl overflow-hidden">
              {/* Mock Extension Header */}
              <div className="bg-[#206EFF] p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield size={20} />
                    <span className="font-semibold font-inter">
                      SafeSurf AI
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#30C980] rounded-full"></div>
                    <span className="text-sm font-inter">Protected</span>
                  </div>
                </div>
              </div>

              {/* Mock Extension Content */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#30C980]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield size={32} className="text-[#30C980]" />
                  </div>
                  <h3 className="font-bold text-[#2B2B2B] dark:text-white mb-1 font-sora">
                    You're Protected
                  </h3>
                  <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    5 threats blocked today
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-[#F8F8F8] dark:bg-[#262626] rounded-lg">
                    <div className="text-lg">🎣</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#2B2B2B] dark:text-white font-inter">
                        Phishing blocked
                      </div>
                      <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                        2 minutes ago
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
              Intelligent Protection for Everyone
            </h2>
            <p className="text-xl text-[#7F7F7F] dark:text-[#AAAAAA] max-w-2xl mx-auto font-inter">
              From families to Fortune 500 companies, SafeSurf AI adapts to your
              security needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.key}
                  className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E4E4E4] dark:border-[#333333] p-8 hover:border-[#206EFF]/50 transition-all duration-200 cursor-pointer"
                  onClick={() => setActiveFeature(feature.key)}
                >
                  <div className="w-12 h-12 bg-[#206EFF]/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={24} className="text-[#206EFF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
                    {feature.title}
                  </h3>
                  <p className="text-[#7F7F7F] dark:text-[#AAAAAA] leading-relaxed font-inter">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-[#1A1A1A]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
              Built for Every User
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-[#30C980]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#30C980]/20 transition-all duration-200">
                <Users size={32} className="text-[#30C980]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
                Families
              </h3>
              <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-6 font-inter">
                Parental controls, safe browsing for kids, and peace of mind for
                parents
              </p>
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 text-[#30C980] hover:text-[#28B574] font-medium transition-colors font-inter"
              >
                Family Dashboard <ArrowRight size={16} />
              </a>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-[#206EFF]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#206EFF]/20 transition-all duration-200">
                <Shield size={32} className="text-[#206EFF]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
                Individuals
              </h3>
              <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-6 font-inter">
                Personal protection with smart threat explanations and
                customizable security
              </p>
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 text-[#206EFF] hover:text-[#1E5BCC] font-medium transition-colors font-inter"
              >
                Personal Dashboard <ArrowRight size={16} />
              </a>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-[#FFC107]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#FFC107]/20 transition-all duration-200">
                <Building size={32} className="text-[#FFC107]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
                Businesses
              </h3>
              <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-6 font-inter">
                Enterprise-grade security with compliance reporting and team
                management
              </p>
              <a
                href="/business"
                className="inline-flex items-center gap-2 text-[#FFC107] hover:text-[#E0AC06] font-medium transition-colors font-inter"
              >
                Business Dashboard <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
              Trusted by Thousands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E4E4E4] dark:border-[#333333] p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-[#FFC107] fill-current"
                    />
                  ))}
                </div>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-6 font-inter leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-[#2B2B2B] dark:text-white font-inter">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    {testimonial.role} • {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#206EFF] to-[#1E5BCC]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-sora">
            Ready to Browse Safely?
          </h2>
          <p className="text-xl text-white/80 mb-8 font-inter">
            Join thousands of users who trust SafeSurf AI to keep them safe
            online
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/account/signup"
              className="flex items-center gap-2 px-8 py-4 bg-white text-[#206EFF] rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 active:scale-[0.99] font-inter"
            >
              Start Free Today
              <ArrowRight size={20} />
            </a>
            <a
              href="/business"
              className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white rounded-xl font-semibold hover:border-white/40 transition-all duration-200 font-inter"
            >
              Enterprise Solutions
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-[#206EFF] rounded-lg flex items-center justify-center">
                <Shield size={16} className="text-white" />
              </div>
              <span className="text-lg font-bold font-sora">SafeSurf AI</span>
            </div>
            <div className="flex items-center gap-8">
              <a
                href="/privacy"
                className="text-[#AAAAAA] hover:text-white transition-colors font-inter"
              >
                Privacy
              </a>
              <a
                href="/terms"
                className="text-[#AAAAAA] hover:text-white transition-colors font-inter"
              >
                Terms
              </a>
              <a
                href="/support"
                className="text-[#AAAAAA] hover:text-white transition-colors font-inter"
              >
                Support
              </a>
            </div>
          </div>
          <div className="border-t border-[#333333] mt-8 pt-8 text-center">
            <p className="text-[#AAAAAA] font-inter">
              © 2024 SafeSurf AI. All rights reserved. Secure browsing powered
              by AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
