import { useCallback, useState } from 'react';

export function useShowOnHover() {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const resetHover = useCallback(() => {
    setIsHovered(false);
  }, []);

  return {
    isHovered,
    hoverEventHandlers: {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    },
    resetHover,
  };
}
