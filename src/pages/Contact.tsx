import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import Card3D from '@/components/Card3D';
import GlowingText from '@/components/GlowingText';
import FloatingParticles from '@/components/FloatingParticles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { 
  ArrowRight, 
  Mail, 
  MessageSquare, 
  Phone, 
  MapPin,
  Send,
  Rocket
} from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out! I'll get back to you as soon as possible.",
    });
    
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@ravinovus.com',
      link: 'mailto:hello@ravinovus.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      title: 'Available',
      value: 'Worldwide (Remote)',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingParticles />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 md:pt-48 lg:pt-56 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-float" />
        </div>

        <div className="container relative mx-auto px-4 xl:max-w-5xl">
          <div className="text-center">
            <AnimateOnScroll animation="slide-down">
              <h1 className="font-display text-5xl sm:text-6xl font-bold text-foreground">
                Get in <GlowingText blinking>Touch</GlowingText>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={100}>
              <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
                Let's turn your idea into a powerful digital solution. Ready to start your next project?
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <AnimateOnScroll animation="slide-left">
              <Card3D>
                <form onSubmit={handleSubmit} className="p-8 md:p-12 rounded-2xl bg-card border border-border/50">
                  <h2 className="text-2xl font-display font-bold text-foreground mb-8">
                    Tell me about your project
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                        Your name <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                        Email address <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-muted-foreground mb-2">
                        Company / Project Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                        placeholder="Acme Inc."
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                        Project details <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none resize-none"
                        placeholder="Tell me about your project, goals, and timeline..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="hero" 
                      size="xl" 
                      className="w-full group"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="animate-blink-fast">Sending...</span>
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Card3D>
            </AnimateOnScroll>

            {/* Contact Info */}
            <div className="space-y-8">
              <AnimateOnScroll animation="slide-right">
                <div className="p-8 md:p-12 rounded-2xl bg-card/50 border border-border/50">
                  <MessageSquare className="w-12 h-12 text-primary mb-6 animate-float" />
                  <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                    Let's build something exceptional
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Have a project in mind? I'd love to hear about it. Reach out and let's discuss 
                    how I can help bring your vision to life.
                  </p>

                  <div className="space-y-6">
                    {contactInfo.map((info, index) => (
                      <a
                        key={info.title}
                        href={info.link}
                        className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:animate-pulse-glow">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{info.title}</p>
                          <p className="font-semibold text-foreground">{info.value}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </a>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="slide-right" delay={100}>
                <Card3D>
                  <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30">
                    <Rocket className="w-10 h-10 text-primary mb-4 animate-float" />
                    <h3 className="text-xl font-display font-semibold text-foreground mb-4">
                      Quick Response Guarantee
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      I typically respond within 24 hours. For urgent projects, 
                      mention it in your message and I'll prioritize your request.
                    </p>
                    <Button variant="outline" className="group">
                      View Portfolio
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 xl:max-w-6xl">
          <AnimateOnScroll animation="zoom">
            <div className="relative p-12 md:p-16 rounded-3xl overflow-hidden bg-card border border-border/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
              
              {/* Animated dots */}
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary animate-blink"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                    animationDelay: `${i * 300}ms`,
                  }}
                />
              ))}
              
              <div className="relative text-center">
                <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  Ready to start your <GlowingText>digital journey</GlowingText>?
                </h3>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  From concept to launch, I'll be with you every step of the way. 
                  Let's create something amazing together.
                </p>
                <Button variant="hero" size="xl" className="group">
                  Contact RaviNovus Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;