import React from 'react';

interface AvatarProps {
  name: string;
  size?: number;
  color?: string;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  size = 36,
  color = '#166534',
  className = ''
}) => {
  const initial = name ? name[0].toUpperCase() : 'S';
  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        fontSize: size * 0.4,
      }}
      className={`rounded-full flex items-center justify-center font-bold text-white shrink-0 select-none shadow-sm ${className}`}
    >
      {initial}
    </div>
  );
};
