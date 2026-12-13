'use client';

import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-bg-base/80 backdrop-blur">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="text-lg font-semibold">Startup Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#features"
              className="text-sm text-text-secondary hover:text-text-primary"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-text-secondary hover:text-text-primary"
            >
              Pricing
            </a>
            <button className="btn btn-secondary text-sm">Sign in</button>
            <button className="btn btn-primary text-sm">Start free</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="badge badge-brand mb-6">Now in Beta</div>
            <h1 className="font-display text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
              Build your SaaS in hours, not months
            </h1>
            <p className="mt-6 text-lg text-text-secondary">
              Autonomous startup builder that researches niches, designs premium UIs,
              and ships production-ready applications.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <button className="btn btn-primary h-11 px-8">
                Start building free
              </button>
              <button className="btn btn-secondary h-11 px-8">
                View demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section bg-bg-subtle">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-display text-3xl font-light">
              Everything you need to ship
            </h2>
            <p className="mt-4 text-text-secondary">
              From research to deployment, we handle the heavy lifting.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Niche Research',
                description: 'AI-powered market analysis finds your best opportunity.',
              },
              {
                title: 'Premium Design',
                description: 'Stripe-quality UI that converts visitors into customers.',
              },
              {
                title: 'Full-Stack Build',
                description: 'Next.js, Supabase, Stripe - production ready.',
              },
              {
                title: 'Automated Testing',
                description: 'E2E tests, visual QA, security audits - all automatic.',
              },
              {
                title: 'One-Click Deploy',
                description: 'GitHub + Vercel CI/CD pipeline included.',
              },
              {
                title: 'Email Automation',
                description: 'Welcome sequences, trial nudges, payment recovery.',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="card"
              >
                <h3 className="font-medium">{feature.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-display text-3xl font-light">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-text-secondary">
              Start free, upgrade when you're ready.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: 'Starter',
                price: '$0',
                description: 'Perfect for testing ideas',
                features: ['1 startup/month', 'Basic analytics', 'Email support'],
              },
              {
                name: 'Pro',
                price: '$29',
                description: 'For serious builders',
                features: [
                  'Unlimited startups',
                  'Advanced analytics',
                  'Priority support',
                  'Custom domains',
                ],
                popular: true,
              },
              {
                name: 'Team',
                price: '$79',
                description: 'For growing teams',
                features: [
                  'Everything in Pro',
                  'Team collaboration',
                  'API access',
                  'SLA support',
                ],
              },
            ].map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`card relative ${
                  tier.popular ? 'border-brand ring-1 ring-brand' : ''
                }`}
              >
                {tier.popular && (
                  <div className="badge badge-brand absolute -top-3 right-4">
                    Most popular
                  </div>
                )}
                <h3 className="font-medium">{tier.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-light">
                    {tier.price}
                  </span>
                  <span className="text-text-secondary">/month</span>
                </div>
                <p className="mt-2 text-sm text-text-secondary">
                  {tier.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <svg
                        className="h-5 w-5 text-success"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`btn mt-8 w-full h-11 ${
                    tier.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  Get started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-accent text-accent-text">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-light">
            Ready to build your startup?
          </h2>
          <p className="mt-4 text-text-secondary" style={{ color: 'var(--text-secondary)' }}>
            Join builders shipping profitable SaaS products every day.
          </p>
          <button className="btn mt-8 h-11 bg-bg-base text-text-primary hover:bg-bg-subtle">
            Start building free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <span className="text-lg font-semibold">Startup Builder</span>
              <p className="mt-4 text-sm text-text-secondary">
                Autonomous B2B SaaS startup builder.
              </p>
            </div>
            <div>
              <h4 className="label">Product</h4>
              <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">Features</a></li>
                <li><a href="#" className="hover:text-text-primary">Pricing</a></li>
                <li><a href="#" className="hover:text-text-primary">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="label">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">About</a></li>
                <li><a href="#" className="hover:text-text-primary">Blog</a></li>
                <li><a href="#" className="hover:text-text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="label">Legal</h4>
              <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">Privacy</a></li>
                <li><a href="#" className="hover:text-text-primary">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-text-secondary">
            © 2024 Startup Builder. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
