interface GlowingTextProps {
  children: string;
  className?: string;
  blinking?: boolean;
}

const GlowingText = ({ children, className = '', blinking = false }: GlowingTextProps) => {
  return (
    <span
      className={`relative inline-block gradient-text ${blinking ? 'animate-text-blink' : ''} ${className}`}
    >
      {children}
      <span
        className="absolute inset-0 blur-xl opacity-50 gradient-text"
        aria-hidden="true"
      >
        {children}
      </span>
    </span>
  );
};

export default GlowingText;
