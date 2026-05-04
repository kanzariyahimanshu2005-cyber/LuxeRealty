import { motion } from 'motion/react';
import * as React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({ children, variant = 'primary', className = '', onClick, ...props }: ButtonProps) {
  const baseClasses = "px-6 py-3 rounded-full font-display font-semibold tracking-wide transition-all duration-300 active:scale-95";
  const variants = {
    primary: "bg-brand-gradient text-white shadow-xl shadow-brand-red/10 hover:shadow-brand-red/30 hover:glow-brand-red ring-1 ring-white/10",
    outline: "border border-white/10 text-gray-300 hover:border-brand-red/50 hover:bg-white/5 backdrop-blur-sm"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
}
