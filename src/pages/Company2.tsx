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
  Users,
  Globe,
  Award,
  Lightbulb
} from 'lucide-react';

const Company2 = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission Driven',
      description: 'We believe in building tools that empower developers to create without limits.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision we make starts with how it will impact our customers.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We push boundaries and embrace new ideas to stay ahead of the curve.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Great things happen when talented people work together toward a shared vision.',
    },
  ];

  const stats = [
    { value: '2019', label: 'Founded' },
    { value: '250+', label: 'Team Members' },
    { value: '50+', label: 'Countries' },
    { value: '$100M+', label: 'Raised' },
  ];

  const team = [
    { name: 'Sarah Chen', role: 'CEO & Co-founder', avatar: 'https://i.pravatar.cc/200?img=1' },
    { name: 'Marcus Johnson', role: 'CTO & Co-founder', avatar: 'https://i.pravatar.cc/200?img=2' },
    { name: 'Emily Rodriguez', role: 'VP Engineering', avatar: 'https://i.pravatar.cc/200?img=3' },
    { name: 'David Kim', role: 'VP Design', avatar: 'https://i.pravatar.cc/200?img=4' },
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
                Design, Build,{' '}
                <GlowingText blinking>Scale</GlowingText>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-left" delay={100}>
              <p className="mt-8 text-xl text-muted-foreground max-w-2xl">
                Computers used to be magical. But much of that magic has been lost over time. 
                We're on a mission to bring it back.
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
                alt="Team collaboration"
                className="rounded-3xl shadow-3d animate-tilt-3d"
              />
            </AnimateOnScroll>

            <div className="space-y-8">
              <AnimateOnScroll animation="slide-right">
                <span className="text-sm font-semibold uppercase tracking-widest text-primary animate-blink">
                  Our Mission
                </span>
                <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
                  Help great teams become{' '}
                  <GlowingText>dream teams</GlowingText>
                </h2>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-right" delay={100}>
                <p className="text-lg text-muted-foreground">
                  We believe that the best work comes from empowered teams. Our platform 
                  removes the friction from development, letting you focus on what matters 
                  most: building amazing products that change the world.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-up" delay={200}>
                <Button variant="hero" size="lg" className="group">
                  Join Our Team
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
              We <GlowingText>Scaled</GlowingText>!
            </h2>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              A growing team doesn't need to mean growing pains. Our values guide 
              everything we do.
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

      {/* Leadership Team */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="slide-up" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Meet Our <GlowingText>Leadership</GlowingText>
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              The visionaries behind Scale.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimateOnScroll key={member.name} animation="zoom" delay={index * 100}>
                <Card3D>
                  <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 text-center transition-all duration-300">
                    <div className="relative mb-6">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto ring-4 ring-primary/20 group-hover:ring-primary/50 transition-all duration-300"
                      />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="text-lg font-display font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-muted-foreground">{member.role}</p>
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
            <Globe className="w-16 h-16 mx-auto text-primary mb-8 animate-float" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Join our global <GlowingText blinking>team</GlowingText>
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={100}>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              We're always looking for talented individuals who share our vision.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up" delay={200}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" className="group">
                View Open Positions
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

export default Company2;
