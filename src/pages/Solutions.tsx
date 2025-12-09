import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import Card3D from '@/components/Card3D';
import GlowingText from '@/components/GlowingText';
import FloatingParticles from '@/components/FloatingParticles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  ArrowRight, 
  Code, 
  Smartphone, 
  Brain, 
  Globe, 
  Box, 
  Palette,
  Zap,
  CheckCircle2
} from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      icon: Code,
      title: 'Full-Stack Web Development',
      description: 'High-performance websites and web apps using modern technologies.',
      tech: 'Next.js, React.js, Node.js, MongoDB, MERN, PERN',
      features: ['Custom Web Apps', 'Dashboards & Portals', 'SaaS Platforms', 'API Integration & Backend Systems'],
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile apps for Android & iOS.',
      tech: 'React Native, Flutter',
      features: ['Business Apps', 'Social Apps', 'Ecommerce Apps', 'Custom Mobile Solutions'],
    },
    {
      icon: Brain,
      title: 'Python & AI Development',
      description: 'AI-powered and automation-ready solutions.',
      tech: 'Python, AI, Machine Learning, Flask, Django, Golang, NLP, Blockchain, Web3',
      features: ['Chatbots', 'Automation Scripts', 'Data Processing Tools', 'Smart AI Applications', 'Blockchain Apps'],
    },
    {
      icon: Globe,
      title: 'WordPress & CMS Development',
      description: 'Fast, clean, and easy-to-manage websites.',
      tech: 'WordPress, Shopify, Elementor, Webflow, Framer',
      features: ['Custom Themes', 'Custom Plugins', 'Ecommerce Stores', 'Landing Pages'],
    },
    {
      icon: Box,
      title: '3D Web & Interactive Experiences',
      description: 'Stunning 3D visuals and immersive web experiences.',
      tech: 'Three.js, React Three Fiber',
      features: ['3D Animations', 'Interactive Models', 'Product Showcases', 'Portfolio Experiences'],
    },
    {
      icon: Palette,
      title: 'UI/UX & Graphic Design',
      description: 'Beautiful, user-friendly, and brand-focused designs.',
      tech: 'Figma, Adobe XD',
      features: ['Web & Mobile UI/UX', 'Branding & Identity', 'Wireframes', 'Prototypes'],
    },
  ];

  const techStack = [
    'React.js', 'Next.js', 'Node.js', 'Python', 'Flutter', 'React Native', 
    'Three.js', 'MongoDB', 'PostgreSQL', 'WordPress', 'Shopify', 'Figma'
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingParticles />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 md:pt-48 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-float-slow" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-6xl">
          <div className="max-w-4xl mx-auto text-center">
            <AnimateOnScroll animation="slide-down">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground">
                Services I{' '}
                <GlowingText blinking>Offer</GlowingText>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={100}>
              <p className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive digital solutions designed to help your business thrive. 
                From web development to AI, I've got you covered.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={200}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" className="group">
                  Get a Quote
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="xl">
                  View Portfolio
                </Button>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, index) => (
              <AnimateOnScroll
                key={solution.title}
                animation={index % 3 === 0 ? 'slide-left' : index % 3 === 1 ? 'slide-up' : 'slide-right'}
                delay={index * 100}
              >
                <Card3D>
                  <div className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 h-full">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:animate-pulse-glow">
                      <solution.icon className="w-7 h-7 text-primary" />
                    </div>

                    <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{solution.description}</p>
                    
                    <p className="text-xs text-primary/80 mb-4 font-medium">{solution.tech}</p>

                    <ul className="space-y-2">
                      {solution.features.map((feature, i) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-accent animate-blink" style={{ animationDelay: `${i * 200}ms` }} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <ArrowRight className="absolute bottom-8 right-8 w-5 h-5 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Technologies I <GlowingText>Work With</GlowingText>
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              Modern tools and frameworks for cutting-edge solutions.
            </p>
          </AnimateOnScroll>

          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <AnimateOnScroll key={tech} animation="zoom" delay={index * 50}>
                <div className="px-6 py-3 rounded-full bg-card border border-border/50 hover:border-primary/30 text-foreground font-medium transition-all duration-300 hover:shadow-glow cursor-default">
                  {tech}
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
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Ready to start your <GlowingText blinking>project</GlowingText>?
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={100}>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Let's discuss your requirements and build something exceptional together.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={200}>
            <Button variant="hero" size="xl" className="group mt-10">
              Contact RaviNovus
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </AnimateOnScroll>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Solutions;