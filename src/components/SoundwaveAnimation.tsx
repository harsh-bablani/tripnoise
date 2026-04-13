interface SoundwaveAnimationProps {
  bars?: number;
  height?: number;
  className?: string;
}

export default function SoundwaveAnimation({ bars = 12, height = 48, className = '' }: SoundwaveAnimationProps) {
  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      style={{ height: `${height}px` }}
      aria-label="TripNoise soundwave"
    >
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="soundwave-bar"
          style={{ animationDelay: `${i * 0.08}s` }}
        />
      ))}
    </div>
  );
}
