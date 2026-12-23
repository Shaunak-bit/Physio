import { useState } from 'react';

/**
 * Small reusable hook for hover and focus visual feedback
 * when styling elements with inline JavaScript objects.
 */
export function useHover() {
  const [isHovered, setIsHovered] = useState(false);

  const hoverProps = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocus: () => setIsHovered(true),
    onBlur: () => setIsHovered(false),
  };

  return [isHovered, hoverProps];
}
