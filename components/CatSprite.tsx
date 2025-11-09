import React from 'react';

interface CatSpriteProps {
  colors: {
    body: string;
    detail1: string;
    detail2: string;
  };
  className?: string;
  isFlying?: boolean;
}

const PIXEL_MAP = [
  [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 0],
  [2, 0, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 2],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 1, 1],
  [0, 0, 0, 2, 2, 1, 1, 1, 1, 1, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
];
const SPRITE_WIDTH = 14;
const SPRITE_HEIGHT = 11;


const CatSprite: React.FC<CatSpriteProps> = ({ colors, className, isFlying = false }) => {
  const colorMap: Record<number, string> = {
    1: colors.body,
    2: colors.detail1,
    3: colors.detail2,
  };

  return (
    <svg 
        viewBox={`0 0 ${SPRITE_WIDTH} ${SPRITE_HEIGHT}`} 
        className={className} 
        style={{ transform: isFlying ? 'rotate(-15deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease-out' }}
        shapeRendering="crispEdges" // Ensures sharp pixelated look
    >
      {PIXEL_MAP.map((row, y) => 
        row.map((pixel, x) => {
          if (pixel === 0) return null;
          return <rect key={`${y}-${x}`} x={x} y={y} width="1" height="1" fill={colorMap[pixel]} />
        })
      )}
    </svg>
  );
};

export default CatSprite;