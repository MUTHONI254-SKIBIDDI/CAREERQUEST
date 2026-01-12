
import React from 'react';

interface DuoButtonProps {
  children: React.ReactNode;
  // Use React.MouseEvent to support event-driven actions like stopPropagation
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  color?: string;
  borderColor?: string;
  className?: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'full';
}

const DuoButton: React.FC<DuoButtonProps> = ({
  children,
  onClick,
  color = '#58cc02',
  borderColor = '#46a302',
  className = '',
  disabled = false,
  variant = 'primary',
  size = 'md'
}) => {
  const getStyles = () => {
    switch(variant) {
      case 'outline':
        return `bg-white border-2 border-gray-200 text-gray-400 hover:bg-gray-50 active:translate-y-[2px] active:shadow-none`;
      case 'ghost':
        return `bg-transparent text-gray-500 hover:bg-gray-100 active:bg-gray-200`;
      case 'secondary':
        return `bg-[#1cb0f6] border-b-4 border-[#1899d6] text-white hover:brightness-110 active:border-b-0 active:translate-y-[4px]`;
      default:
        return `bg-[${color}] border-b-4 border-[${borderColor}] text-white hover:brightness-110 active:border-b-0 active:translate-y-[4px]`;
    }
  };

  const getSize = () => {
    switch(size) {
      case 'sm': return 'px-4 py-2 text-sm';
      case 'lg': return 'px-8 py-4 text-xl font-extrabold';
      case 'full': return 'w-full py-4 text-lg font-bold';
      default: return 'px-6 py-3 text-base font-bold';
    }
  };

  // Tailwind doesn't support dynamic hex in brackets easily without JIT safelist
  // Using inline styles for the custom colors if primary
  const dynamicStyle = variant === 'primary' ? {
    backgroundColor: color,
    borderBottomColor: borderColor,
  } : {};

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={dynamicStyle}
      className={`
        rounded-2xl transition-all duration-100 flex items-center justify-center gap-2
        ${getSize()} ${getStyles()} ${disabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer'}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default DuoButton;
