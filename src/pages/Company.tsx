import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import Card3D from '@/components/Card3D';
import GlowingText from '@/components/GlowingText';
import FloatingParticles from '@/components/FloatingParticles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import teamImage from '@/assets/team-illustration.png';
import { 
  ArrowRight, 
  Target, 
  Heart, 
  Code,
  Rocket,
  Award,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';

const Company = () => {
  const values = [
    {
      icon: Target,
      title: 'Business-Focused',
      description: 'Every solution is designed with your business goals in mind, ensuring real impact and growth.',
    },
    {
      icon: Heart,
      title: 'Client First',
      description: '100% client satisfaction is my priority. Your success is my success.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Using cutting-edge technologies and creative approaches to deliver modern solutions.',
    },
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Modern, scalable, and maintainable code that grows with your business.',
    },
  ];

  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '100%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support' },
  ];

  const approach = [
    'Understand your goals',
    'Build with precision',
    'Deliver with excellence',
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingParticles />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 md:pt-48 lg:pt-56 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-6xl">
          <div className="max-w-4xl">
            <AnimateOnScroll animation="slide-left">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground">
                About{' '}
                <GlowingText blinking>RaviNovus</GlowingText>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-left" delay={100}>
              <p className="mt-8 text-xl text-muted-foreground max-w-2xl">
                Innovating the Digital Future. I turn ideas into high-quality digital experiences 
                that help businesses grow faster in today's competitive world.
              </p>
            </AnimateOnScroll>
          </div>

          {/* Stats */}
          <AnimateOnScroll animation="slide-up" delay={200}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border/50">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-display font-bold gradient-text animate-text-blink" style={{ animationDelay: `${index * 200}ms` }}>
                    {stat.value}
                  </div>
                  <p className="mt-2 text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateOnScroll animation="slide-left">
              <img
                src={teamImage}
                alt="RaviNovus workspace"
                className="rounded-3xl shadow-3d animate-tilt-3d"
              />
            </AnimateOnScroll>

            <div className="space-y-8">
              <AnimateOnScroll animation="slide-right">
                <span className="text-sm font-semibold uppercase tracking-widest text-primary animate-blink">
                  My Approach
                </span>
                <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
                  Turning ideas into{' '}
                  <GlowingText>digital excellence</GlowingText>
                </h2>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-right" delay={100}>
                <p className="text-lg text-muted-foreground">
                  At RaviNovus, I transform ideas into high-quality digital experiences. 
                  With expertise in modern technologies, clean design, and business-focused execution, 
                  I help startups, brands, and enterprises build digital products that stand out.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-up" delay={150}>
                <div className="space-y-4">
                  <p className="font-semibold text-foreground">My approach is simple:</p>
                  <div className="flex flex-wrap gap-4">
                    {approach.map((step, i) => (
                      <div key={step} className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
                        <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                          {i + 1}
                        </span>
                        <span className="text-foreground">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-up" delay={200}>
                <Button variant="hero" size="lg" className="group">
                  Start a Project
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Why Choose <GlowingText>RaviNovus</GlowingText>?
            </h2>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              I deliver more than just code. I deliver digital solutions that drive real business results.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <AnimateOnScroll key={value.title} animation="slide-up" delay={index * 100}>
                <Card3D>
                  <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 text-center h-full transition-all duration-300">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                      <value.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* What I Deliver */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              What I <GlowingText>Deliver</GlowingText>
            </h2>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Modern & Scalable Code',
              'Pixel-Perfect Design',
              'On-Time Delivery',
              '100% Client Satisfaction',
              'Business-Focused Solutions',
              'Ongoing Support',
            ].map((item, index) => (
              <AnimateOnScroll key={item} animation="zoom" delay={index * 100}>
                <div className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
                  <CheckCircle2 className="w-8 h-8 text-accent flex-shrink-0 animate-blink" style={{ animationDelay: `${index * 150}ms` }} />
                  <p className="font-semibold text-foreground">{item}</p>
                </div>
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
            <Rocket className="w-16 h-16 mx-auto text-primary mb-8 animate-float" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Ready to build something <GlowingText blinking>exceptional</GlowingText>?
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={100}>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Let's turn your vision into a powerful digital reality.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={200}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" className="group">
                Contact RaviNovus Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Company;