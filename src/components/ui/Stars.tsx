import React from 'react';
import { Star } from 'lucide-react';

interface StarsProps {
  score: number;
  showValue?: boolean;
}

export const Stars: React.FC<StarsProps> = ({ score, showValue = true }) => {
  const fullStars = Math.floor(score);
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={`${
            i <= fullStars
              ? 'fill-amber-400 text-amber-400'
              : 'fill-gray-200 text-gray-200'
          }`}
        />
      ))}
      {showValue && (
        <span className="text-xs font-semibold text-gray-600 ml-1">
          {score.toFixed(1)}
        </span>
      )}
    </div>
  );
};
