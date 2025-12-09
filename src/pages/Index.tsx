import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import Card3D from '@/components/Card3D';
import GlowingText from '@/components/GlowingText';
import FloatingParticles from '@/components/FloatingParticles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import heroImage from '@/assets/hero-illustration.png';
import teamImage from '@/assets/team-illustration.png';
import { 
  Rocket, 
  Zap, 
  Shield, 
  Code, 
  Smartphone,
  Brain,
  Box,
  Palette,
  ArrowRight,
  Star,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: Code,
      title: 'Full-Stack Web Development',
      description: 'High-performance websites and web apps using Next.js, React.js, Node.js, MongoDB, MERN, PERN.',
      color: 'primary',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile apps for Android & iOS using React Native and Flutter.',
      color: 'accent',
    },
    {
      icon: Brain,
      title: 'AI & Automation',
      description: 'AI-powered solutions with Python, Machine Learning, NLP, Blockchain, and Web3.',
      color: 'secondary',
    },
    {
      icon: Box,
      title: '3D Web Experiences',
      description: 'Stunning 3D visuals and immersive web experiences with Three.js and React Three Fiber.',
      color: 'primary',
    },
    {
      icon: Palette,
      title: 'UI/UX & Branding',
      description: 'Beautiful, user-friendly designs with Figma and Adobe XD for web, mobile, and branding.',
      color: 'accent',
    },
    {
      icon: Zap,
      title: 'WordPress & CMS',
      description: 'Fast, clean websites with WordPress, Shopify, Elementor, Webflow, and Framer.',
      color: 'secondary',
    },
  ];

  const stats = [
    { value: '100%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '24/7', label: 'Support Available' },
    { value: '5+', label: 'Years Experience' },
  ];

  const testimonials = [
    {
      quote: "RaviNovus transformed our vision into reality. The attention to detail and modern approach exceeded our expectations.",
      author: "Sarah Chen",
      role: "CEO, TechFlow",
      avatar: "https://i.pravatar.cc/100?img=1",
    },
    {
      quote: "The best investment we made this year. Our web app is now lightning fast and beautifully designed.",
      author: "Marcus Johnson",
      role: "Founder, Nexus",
      avatar: "https://i.pravatar.cc/100?img=2",
    },
    {
      quote: "Professional, creative, and delivered on time. RaviNovus is our go-to for all digital solutions.",
      author: "Emily Rodriguez",
      role: "Marketing Director, StartupX",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
  ];

  const whyChoose = [
    'Modern & Scalable Code',
    'Pixel-Perfect Design',
    'On-Time Delivery',
    '100% Client Satisfaction',
    'Business-Focused Solutions',
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingParticles />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 md:pt-48 lg:pt-56 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="text-center lg:text-left">
              <AnimateOnScroll animation="slide-down" delay={0}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-border-glow">
                  <Sparkles className="w-4 h-4 text-primary animate-blink" />
                  <span className="text-sm font-medium text-primary">Custom. Creative. High-Performance.</span>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-left" delay={100}>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                  <GlowingText blinking>RaviNovus</GlowingText>
                </h1>
                <p className="mt-4 font-display text-2xl sm:text-3xl text-foreground/80">
                  Your Partner in Modern Digital Solutions
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-left" delay={200}>
                <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                  I build powerful, scalable, and visually stunning digital products that help businesses 
                  grow faster in today's competitive world.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-up" delay={300}>
                <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
                  {['Full-Stack Web Development', 'Mobile App Development', 'AI & Automation', '3D Web Experiences', 'UI/UX & Branding'].map((item, i) => (
                    <span key={item} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-blink" style={{ animationDelay: `${i * 200}ms` }} />
                      {item}
                    </span>
                  ))}
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-up" delay={400}>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button variant="hero" size="xl" className="group">
                    Let's Build Something Exceptional
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="xl">
                    View Portfolio
                  </Button>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade" delay={500}>
                <div className="mt-12 flex items-center gap-4 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/40?img=${i + 10}`}
                        alt="Client avatar"
                        className="w-10 h-10 rounded-full border-2 border-background"
                      />
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">Trusted by 50+ happy clients</p>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right content - Hero Image */}
            <AnimateOnScroll animation="slide-right" delay={200} className="relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl animate-pulse" />
                <img
                  src={heroImage}
                  alt="RaviNovus Digital Solutions"
                  className="relative w-full rounded-3xl animate-float-3d shadow-glow-lg"
                />
                
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 px-4 py-2 bg-card/80 backdrop-blur rounded-xl border border-border animate-float shadow-glow">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-blink" />
                    <span className="text-sm font-medium">Available for Projects</span>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 px-4 py-3 bg-card/80 backdrop-blur rounded-xl border border-border animate-float-slow shadow-glow">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-primary animate-blink-fast" />
                    <div>
                      <p className="text-sm font-semibold">Fast Delivery</p>
                      <p className="text-xs text-muted-foreground">On-time, every time</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>
        
        <div className="container relative mx-auto px-4 xl:max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimateOnScroll key={stat.label} animation="slide-up" delay={index * 100}>
                <Card3D className="group">
                  <div className="text-center p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all duration-300">
                    <div className="text-4xl md:text-5xl font-display font-bold gradient-text animate-text-blink">
                      {stat.value}
                    </div>
                    <p className="mt-2 text-muted-foreground">{stat.label}</p>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 relative bg-card/30">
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
                  About RaviNovus
                </span>
                <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
                  Turning ideas into{' '}
                  <GlowingText>digital experiences</GlowingText>
                </h2>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-right" delay={100}>
                <p className="text-lg text-muted-foreground">
                  At RaviNovus, I turn ideas into high-quality digital experiences. 
                  With expertise in modern technologies, clean design, and business-focused execution, 
                  I help startups, brands, and enterprises build digital products that stand out.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-right" delay={150}>
                <p className="text-lg text-muted-foreground">
                  My approach is simple: <strong className="text-foreground">Understand your goals → Build with precision → Deliver with excellence.</strong>
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-up" delay={200}>
                <Button variant="hero" size="xl" className="group mt-4">
                  Get in Touch
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Services I <GlowingText>Offer</GlowingText>
            </h2>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions to help your business thrive in the digital world.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <AnimateOnScroll
                key={feature.title}
                animation={index % 2 === 0 ? 'slide-left' : 'slide-right'}
                delay={index * 100}
              >
                <Card3D glowColor={feature.color}>
                  <div className="group relative p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-500 h-full">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                      feature.color === 'primary' ? 'bg-primary/20 text-primary' :
                      feature.color === 'accent' ? 'bg-accent/20 text-accent' :
                      'bg-secondary/20 text-secondary'
                    } group-hover:animate-pulse-glow transition-all duration-300`}>
                      <feature.icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>

                    {/* Hover arrow */}
                    <ArrowRight className="absolute bottom-8 right-8 w-5 h-5 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-secondary/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-scale-pulse" />
        
        <div className="container relative mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Why Choose <GlowingText blinking>RaviNovus</GlowingText>?
            </h2>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyChoose.map((item, i) => (
              <AnimateOnScroll key={item} animation="zoom" delay={i * 100}>
                <Card3D>
                  <div className="p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 text-center h-full transition-all duration-300">
                    <CheckCircle2 className="w-8 h-8 text-accent mx-auto mb-4 animate-blink" style={{ animationDelay: `${i * 200}ms` }} />
                    <p className="font-semibold text-foreground">{item}</p>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative bg-card/30">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              What Clients <GlowingText>Say</GlowingText>
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              See what our customers have to say about their experience.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimateOnScroll key={testimonial.author} animation="slide-up" delay={index * 150}>
                <Card3D>
                  <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground flex-grow italic">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border/50">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        className="w-12 h-12 rounded-full ring-2 ring-primary/20"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-3xl animate-float" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-4xl text-center">
          <AnimateOnScroll animation="zoom">
            <Rocket className="w-16 h-16 mx-auto mb-8 text-primary animate-float" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Let's turn your idea into a{' '}
              <GlowingText blinking>powerful digital solution</GlowingText>
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={100}>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to start your next project? Let's build something exceptional together.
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

export default Index;