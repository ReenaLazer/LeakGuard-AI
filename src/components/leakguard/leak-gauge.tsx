export function LeakGauge({ score }: { score: number }) {
  const radius = 70;
  const circumference = Math.PI * radius;
  const progress = (Math.min(Math.max(score, 0), 100) / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 180 100" className="w-full max-w-[260px]">
        <defs>
          <linearGradient id="leak-gauge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--success)" />
            <stop offset="55%" stopColor="var(--warning)" />
            <stop offset="100%" stopColor="var(--destructive)" />
          </linearGradient>
        </defs>
        <path
          d="M20 92 A70 70 0 0 1 160 92"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M20 92 A70 70 0 0 1 160 92"
          fill="none"
          stroke="url(#leak-gauge)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
        />
      </svg>
      <p className="-mt-6 text-4xl font-extrabold">{score}</p>
      <p className="text-sm text-muted-foreground">Leak Score — high exposure</p>
    </div>
  );
}