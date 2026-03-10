"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, HelpCircle, ChevronDown, ChevronUp, ShieldCheck, Zap, Globe, FileText, Lock, Clock } from "lucide-react";

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const plans = [
    {
      name: "Free",
      description: "Perfect for quick, one-off document tasks.",
      priceMonthly: "$0",
      priceAnnual: "$0",
      popular: false,
      features: [
        "10 document tasks per day",
        "Max file size: 10MB",
        "Standard processing speed",
        "Web application only",
        "Files deleted after 2 hours",
      ],
      buttonText: "Start for free",
      buttonHref: "/",
    },
    {
      name: "Premium",
      description: "Everything you need for unlimited document processing.",
      priceMonthly: "$2.99",
      priceAnnual: "$1.99",
      popular: true,
      features: [
        "Unlimited document tasks",
        "Max file size: 2GB",
        "Accelerated processing speed",
        "Web & upcoming mobile app",
        "Ad-free experience",
        "Customer support",
      ],
      buttonText: "Get Premium",
      buttonHref: "/signup?plan=premium",
    },
    {
      name: "Developer",
      description: "For teams and developers building with our API.",
      priceMonthly: "$7.99",
      priceAnnual: "$5.99",
      popular: false,
      features: [
        "Everything in Premium",
        "TurboDocs API Access",
        "10,000 API requests/month",
        "Webhook integrations",
        "Dedicated support agent",
      ],
      buttonText: "Get Developer API",
      buttonHref: "/signup?plan=developer",
    },
  ];

  const compareRows = [
    { section: "Features" },
    { feature: "Daily limit", free: "10 tasks", premium: "Unlimited", dev: "Unlimited" },
    { feature: "Max file size", free: "10MB", premium: "2GB", dev: "2GB" },
    { feature: "Processing speed", free: "Standard", premium: "High Priority", dev: "High Priority" },
    { feature: "Ad-free experience", free: false, premium: true, dev: true },
    { feature: "API Access", free: false, premium: false, dev: "10k calls/mo" },
    { section: "Application" },
    { feature: "Web Platform", free: true, premium: true, dev: true },
    { feature: "Mobile App (Coming soon)", free: false, premium: true, dev: true },
    { feature: "Desktop App (Coming soon)", free: false, premium: true, dev: true },
    { section: "Security & Support" },
    { feature: "256-bit SSL Encryption", free: true, premium: true, dev: true },
    { feature: "Auto file deletion", free: "2 hours", premium: "Immediate/Custom", dev: "Custom API rules" },
    { feature: "Customer Support", free: "Community", premium: "Priority Email", dev: "Dedicated Account Agent" },
  ];

  const faqs = [
    {
      q: "Can I use TurboDocs for free without an account?",
      a: "Yes! You can use all 22 of our tools completely free without signing up. Free users are limited to 10 processing tasks per day and file sizes up to 10MB."
    },
    {
      q: "Are my files secure?",
      a: "Absolutely. We use military-grade 256-bit SSL encryption. All files uploaded by free users are processed in isolated containers and permanently deleted from our servers automatically after 2 hours."
    },
    {
      q: "What is the difference between Monthly and Annual billing?",
      a: "Annual billing saves you up to 33% compared to paying monthly. You will be billed once for the entire year upfront, but the effective monthly cost is much lower."
    },
    {
      q: "Can I cancel my Premium subscription?",
      a: "Yes, you can cancel your subscription at any time from your account dashboard. You will retain access to Premium features until the end of your current billing cycle."
    },
    {
      q: "Do you offer refunds?",
      a: "We offer a 7-day money-back guarantee for all new Premium and Developer subscriptions if you are not safely satisfied with the service."
    }
  ];

  return (
    <div className="flex flex-col items-center pb-24">
      {/* Hero */}
      <section className="w-full bg-surface-50 pt-20 pb-24 px-4 border-b border-surface-200">
        <div className="container mx-auto text-center max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-extrabold text-surface-900 tracking-tight leading-tight mb-6">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-surface-600 mb-10 max-w-2xl mx-auto">
            Choose the plan that's right for you. No hidden fees. Cancel anytime.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="flex items-center justify-center gap-4 mb-14">
            <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-surface-900' : 'text-surface-500'}`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 bg-brand-600 rounded-full p-1 transition-colors focus:outline-none"
            >
              <div 
                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${isAnnual ? 'translate-x-8' : 'translate-x-0'}`}
              />
            </button>
            <span className={`text-sm font-medium flex items-center gap-2 transition-colors ${isAnnual ? 'text-surface-900' : 'text-surface-500'}`}>
              Billed Annually
              <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-bold">Save 33%</span>
            </span>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left relative z-10">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-3xl p-8 border-2 transition-all ${
                  plan.popular ? "border-brand-500 shadow-xl shadow-brand-500/10 scale-105 relative" : "border-surface-200 shadow-sm"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-600 to-accent-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-surface-900 mb-2">{plan.name}</h3>
                <p className="text-surface-500 mb-6 min-h-[48px]">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-5xl font-extrabold text-surface-900">
                    {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                  <span className="text-surface-500 font-medium">/mo</span>
                  {isAnnual && plan.priceAnnual !== "$0" && (
                    <p className="text-sm text-emerald-600 font-medium mt-1">Billed annually</p>
                  )}
                </div>
                <Link
                  href={plan.buttonHref}
                  className={`block w-full text-center py-3 px-6 rounded-full font-bold transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-brand-600 to-accent-600 text-white hover:shadow-lg hover:scale-[1.02]"
                      : "bg-surface-100 text-surface-900 hover:bg-surface-200"
                  }`}
                >
                  {plan.buttonText}
                </Link>
                <div className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-brand-500 shrink-0" />
                      <span className="text-surface-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="w-full py-16 bg-white border-b border-surface-100">
        <div className="container mx-auto px-4 text-center max-w-5xl">
          <p className="text-sm font-semibold text-surface-400 uppercase tracking-widest mb-8">
            Trusted by innovative teams worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text logos for demo purposes. In prod, use real SVG logos */}
            <div className="text-2xl font-black font-sans tracking-tight">ACME Corp</div>
            <div className="text-2xl font-bold font-serif italic">GlobalTech</div>
            <div className="text-2xl font-extrabold tracking-widest uppercase">Nexus</div>
            <div className="text-2xl font-medium tracking-tighter">StarkInd</div>
            <div className="text-2xl font-bold">CyberDyne</div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="w-full py-24 bg-surface-50 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-surface-900 mb-4">Compare the plans</h2>
            <p className="text-surface-600 text-lg">Detailed breakdown of features, application access, and security.</p>
          </div>
          
          <div className="overflow-x-auto bg-white rounded-3xl border border-surface-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-6 bg-surface-50 border-b border-surface-200 w-1/4"></th>
                  <th className="p-6 bg-surface-50 border-b border-surface-200 w-1/4 text-xl font-bold text-surface-900">Free</th>
                  <th className="p-6 bg-surface-50 border-b border-surface-200 w-1/4 text-xl font-bold text-brand-600">Premium</th>
                  <th className="p-6 bg-surface-50 border-b border-surface-200 w-1/4 text-xl font-bold text-surface-900">Developer</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, i) => {
                  if (row.section) {
                    return (
                      <tr key={`sec-${i}`}>
                        <td colSpan={4} className="bg-surface-100/50 p-4 text-sm font-bold text-surface-900 uppercase tracking-wider">
                          {row.section === "Features" && <Zap className="inline w-4 h-4 mr-2" />}
                          {row.section === "Application" && <Globe className="inline w-4 h-4 mr-2" />}
                          {row.section === "Security & Support" && <ShieldCheck className="inline w-4 h-4 mr-2" />}
                          {row.section}
                        </td>
                      </tr>
                    );
                  }
                  return (
                    <tr key={`feat-${i}`} className="border-b border-surface-100 last:border-0 hover:bg-surface-50/50 transition-colors">
                      <td className="p-5 text-surface-700 font-medium">{row.feature}</td>
                      <td className="p-5 text-surface-600">
                        {typeof row.free === "boolean" ? (row.free ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-surface-300" />) : row.free}
                      </td>
                      <td className="p-5 text-surface-900 font-semibold bg-brand-50/30">
                        {typeof row.premium === "boolean" ? (row.premium ? <Check className="w-5 h-5 text-brand-500" /> : <X className="w-5 h-5 text-surface-300" />) : row.premium}
                      </td>
                      <td className="p-5 text-surface-600">
                        {typeof row.dev === "boolean" ? (row.dev ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-surface-300" />) : row.dev}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-24 bg-white px-4 border-t border-surface-100">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-surface-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-surface-600 text-lg">Everything you need to know about the product and billing.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openFaq === i ? "border-brand-500 shadow-md" : "border-surface-200"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white focus:outline-none"
                >
                  <span className="font-bold text-surface-900 pr-8 text-lg">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-brand-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-surface-400 shrink-0" />
                  )}
                </button>
                <div 
                  className={`px-6 pb-6 text-surface-600 transition-all duration-300 origin-top ${
                    openFaq === i ? "block opacity-100" : "hidden opacity-0"
                  }`}
                >
                  {faq.a}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-surface-50 p-8 rounded-3xl border border-surface-200 flex flex-col items-center">
            <HelpCircle className="w-10 h-10 text-brand-500 mb-4" />
            <h3 className="text-xl font-bold text-surface-900 mb-2">Still have questions?</h3>
            <p className="text-surface-600 mb-6">Our support team is here to help you anywhere, anytime.</p>
            <Link href="mailto:support@turbodocs.com" className="bg-surface-900 text-white px-6 py-3 rounded-full font-bold hover:bg-surface-800 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
