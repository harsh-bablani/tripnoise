import { useEffect, useRef } from 'react';

export default function AirplanePath() {
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!path || !plane) return;

    const totalLength = path.getTotalLength();
    let progress = 0;
    let animFrame: number;

    const animate = () => {
      progress = (progress + 0.0015) % 1;
      const pt = path.getPointAtLength(progress * totalLength);
      const ptNext = path.getPointAtLength(Math.min((progress + 0.001) * totalLength, totalLength));
      const angle = Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * (180 / Math.PI);
      plane.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angle})`);
      animFrame = requestAnimationFrame(animate);
    };

    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  return (
    <svg
      viewBox="0 0 1200 400"
      className="w-full h-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d4a017" stopOpacity="0" />
          <stop offset="30%" stopColor="#d4a017" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#00aaff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#00aaff" stopOpacity="0" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Dashed route path */}
      <path
        ref={pathRef}
        d="M 50 300 C 150 250 200 150 350 180 S 500 100 650 200 S 850 280 950 180 S 1100 120 1150 200"
        stroke="url(#pathGrad)"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        opacity="0.5"
      />

      {/* Animated plane */}
      <g ref={planeRef} filter="url(#glow)">
        <g transform="translate(-8, -8)">
          <path
            d="M8 2 L14 8 L8 6 L2 8 Z"
            fill="#f0c040"
            stroke="#d4a017"
            strokeWidth="0.5"
          />
          <path d="M8 6 L8 12" stroke="#d4a017" strokeWidth="1" opacity="0.6" />
        </g>
        <circle r="3" fill="rgba(240,192,64,0.3)" />
      </g>

      {/* Destination dots */}
      {[
        { cx: 350, cy: 180 },
        { cx: 650, cy: 200 },
        { cx: 950, cy: 180 },
      ].map((dot, i) => (
        <g key={i}>
          <circle cx={dot.cx} cy={dot.cy} r="6" fill="rgba(212,160,23,0.15)" stroke="rgba(212,160,23,0.4)" strokeWidth="1" />
          <circle cx={dot.cx} cy={dot.cy} r="2" fill="#d4a017" />
          <circle cx={dot.cx} cy={dot.cy} r="12" fill="none" stroke="rgba(212,160,23,0.15)" strokeWidth="1">
            <animate attributeName="r" values="8;16;8" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  );
}
