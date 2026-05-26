import React from 'react';
import { theme } from '../../theme';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  fullWidth = false,
  className = '',
}) => {
  const baseStyles = 'px-4 py-3 rounded-lg font-semibold transition-all text-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: `text-black font-bold`,
    secondary: 'border-2',
    outline: 'border-2',
  };

  const variantBg = {
    primary: { backgroundColor: theme.neon, color: theme.background },
    secondary: { 
      backgroundColor: theme.surface, 
      borderColor: theme.neon,
      color: theme.neon
    },
    outline: { 
      backgroundColor: 'transparent', 
      borderColor: theme.borderMedium,
      color: theme.textPrimary
    },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${fullWidth ? 'w-full' : ''} ${className}`}
      style={variantBg[variant]}
    >
      {children}
    </button>
  );
};
