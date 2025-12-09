import { useEffect, useState, useRef, ReactNode } from 'react';

interface AnimateOnScrollProps {
  children: ReactNode;
  animation?: 'slide-left' | 'slide-right' | 'slide-up' | 'slide-down' | 'fade' | 'zoom' | 'float-3d';
  delay?: number;
  threshold?: number;
  className?: string;
}

const AnimateOnScroll = ({ 
  children, 
  animation = 'slide-up', 
  delay = 0, 
  threshold = 0.1,
  className = '' 
}: AnimateOnScrollProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const getAnimationClass = () => {
    if (!isVisible) return 'opacity-0 translate-y-10';
    
    switch (animation) {
      case 'slide-left':
        return 'animate-slide-left';
      case 'slide-right':
        return 'animate-slide-right';
      case 'slide-up':
        return 'animate-slide-up';
      case 'slide-down':
        return 'animate-slide-down';
      case 'fade':
        return 'animate-fade-in';
      case 'zoom':
        return 'animate-zoom-in';
      case 'float-3d':
        return 'animate-float-3d';
      default:
        return 'animate-slide-up';
    }
  };

  return (
    <div 
      ref={ref} 
      className={`${getAnimationClass()} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimateOnScroll;
