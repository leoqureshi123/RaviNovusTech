import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import Card3D from '@/components/Card3D';
import GlowingText from '@/components/GlowingText';
import FloatingParticles from '@/components/FloatingParticles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Check, 
  ArrowRight,
  Zap,
  Users,
  Building2
} from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      description: 'Perfect for individuals and small projects',
      price: isAnnual ? 0 : 0,
      period: 'Forever free',
      features: [
        'Up to 3 projects',
        '1GB storage',
        'Community support',
        'Basic analytics',
        'Standard SSL',
      ],
      cta: 'Get Started',
      variant: 'outline' as const,
      popular: false,
    },
    {
      name: 'Pro',
      icon: Users,
      description: 'For growing teams and businesses',
      price: isAnnual ? 49 : 59,
      period: isAnnual ? '/month, billed annually' : '/month',
      features: [
        'Unlimited projects',
        '100GB storage',
        'Priority support',
        'Advanced analytics',
        'Custom domains',
        'Team collaboration',
        'API access',
      ],
      cta: 'Start Free Trial',
      variant: 'hero' as const,
      popular: true,
    },
    {
      name: 'Enterprise',
      icon: Building2,
      description: 'For large-scale organizations',
      price: 'Custom',
      period: 'Contact sales',
      features: [
        'Everything in Pro',
        'Unlimited storage',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee',
        'SSO/SAML',
        'On-premise option',
        'Custom contracts',
      ],
      cta: 'Contact Sales',
      variant: 'outline' as const,
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'Can I change plans later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes, all paid plans come with a 14-day free trial. No credit card required.',
    },
    {
      question: 'What happens when I exceed my limits?',
      answer: 'We\'ll notify you before you reach your limits and help you upgrade to a suitable plan.',
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingParticles />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 md:pt-48 lg:pt-56 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl animate-scale-pulse" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-5xl">
          <div className="text-center">
            <AnimateOnScroll animation="slide-down">
              <h1 className="font-display text-5xl sm:text-6xl font-bold text-foreground">
                Find a plan to power your{' '}
                <GlowingText blinking>team</GlowingText>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={100}>
              <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
                Start free and scale as you grow. All plans include our core features.
              </p>
            </AnimateOnScroll>

            {/* Billing Toggle */}
            <AnimateOnScroll animation="zoom" delay={200}>
              <div className="mt-10 inline-flex items-center gap-4 p-1 rounded-full bg-card border border-border">
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    !isAnnual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    isAnnual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                  }`}
                >
                  Annual
                  <span className="ml-2 text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full animate-blink">
                    Save 20%
                  </span>
                </button>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, index) => (
              <AnimateOnScroll
                key={plan.name}
                animation={index === 0 ? 'slide-left' : index === 2 ? 'slide-right' : 'slide-up'}
                delay={index * 100}
              >
                <Card3D>
                  <div className={`relative p-8 rounded-2xl border transition-all duration-300 h-full ${
                    plan.popular 
                      ? 'bg-card border-primary/50 shadow-glow-lg' 
                      : 'bg-card/50 border-border/50 hover:border-primary/30'
                  }`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold animate-pulse-glow">
                        Most Popular
                      </div>
                    )}

                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        plan.popular ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <plan.icon className={`w-6 h-6 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-display font-semibold text-foreground">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <div className="flex items-end gap-1">
                        {typeof plan.price === 'number' ? (
                          <>
                            <span className="text-5xl font-display font-bold gradient-text">${plan.price}</span>
                            <span className="text-muted-foreground mb-2">{plan.period}</span>
                          </>
                        ) : (
                          <span className="text-4xl font-display font-bold text-foreground">{plan.price}</span>
                        )}
                      </div>
                      {typeof plan.price !== 'number' && (
                        <span className="text-muted-foreground">{plan.period}</span>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, i) => (
                        <li key={feature} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-accent animate-blink" style={{ animationDelay: `${i * 100}ms` }} />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button variant={plan.variant} size="lg" className="w-full group">
                      {plan.cta}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4 xl:max-w-4xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Frequently Asked <GlowingText>Questions</GlowingText>
            </h2>
          </AnimateOnScroll>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <AnimateOnScroll key={faq.question} animation="slide-up" delay={index * 100}>
                <Card3D>
                  <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-scale-pulse" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-4xl text-center">
          <AnimateOnScroll animation="zoom">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Still have <GlowingText blinking>questions</GlowingText>?
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={100}>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Our team is here to help you find the perfect plan for your needs.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={200}>
            <Button variant="hero" size="xl" className="group mt-10">
              Talk to Sales
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </AnimateOnScroll>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
