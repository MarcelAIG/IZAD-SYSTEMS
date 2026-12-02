import React, { useRef, useState, useEffect } from 'react';

interface ScaledShowcaseProps {
  designWidth?: number;
  designHeight?: number;
  children: React.ReactNode;
}

/**
 * Preserves the exact horizontal desktop composition on smaller viewports (mobile/tablet)
 * by proportionally scaling the fixed-width vector/HTML canvas cleanly to fit its container.
 */
export function ScaledShowcase({
  designWidth = 740,
  designHeight = 450,
  children,
}: ScaledShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [measuredHeight, setMeasuredHeight] = useState(designHeight);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const availableWidth = containerRef.current.clientWidth;
      const nextScale = availableWidth < designWidth ? availableWidth / designWidth : 1;
      setScale(nextScale);
      if (contentRef.current) {
        setMeasuredHeight(contentRef.current.offsetHeight || designHeight);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (containerRef.current) ro.observe(containerRef.current);
    if (contentRef.current) ro.observe(contentRef.current);

    return () => ro.disconnect();
  }, [designWidth, designHeight]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden flex justify-center items-start"
      style={{ height: `${Math.ceil(measuredHeight * scale)}px` }}
    >
      <div
        ref={contentRef}
        style={{
          width: `${designWidth}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
        className="shrink-0"
      >
        {children}
      </div>
    </div>
  );
}
