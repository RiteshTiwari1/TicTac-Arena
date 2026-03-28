interface TimerProps {
  seconds: number;
}

export default function Timer({ seconds }: TimerProps) {
  const percentage = (seconds / 30) * 100;
  const color =
    seconds > 15 ? "bg-green-500" : seconds > 7 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="w-full max-w-[320px] mx-auto">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-slate-400 uppercase tracking-wider">Time left</span>
        <span
          className={`text-lg font-mono font-bold ${
            seconds > 15 ? "text-green-400" : seconds > 7 ? "text-yellow-400" : "text-red-400 animate-pulse"
          }`}
        >
          {seconds}s
        </span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
