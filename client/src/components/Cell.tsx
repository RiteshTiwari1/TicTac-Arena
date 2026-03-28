interface CellProps {
  value: number;
  index: number;
  onClick: (index: number) => void;
  disabled: boolean;
  isWinning: boolean;
}

export default function Cell({ value, index, onClick, disabled, isWinning }: CellProps) {
  const symbol = value === 1 ? "X" : value === 2 ? "O" : "";
  const colorClass =
    value === 1 ? "text-cyan-400" : value === 2 ? "text-rose-400" : "";

  return (
    <button
      onClick={() => onClick(index)}
      disabled={disabled || value !== 0}
      className={`
        aspect-square flex items-center justify-center
        text-5xl sm:text-6xl font-bold
        border border-slate-600/50 rounded-lg
        transition-all duration-200
        ${colorClass}
        ${isWinning ? "bg-slate-700/80 scale-105 ring-2 ring-yellow-400" : "bg-slate-800/60"}
        ${!disabled && value === 0 ? "hover:bg-slate-700/60 cursor-pointer" : "cursor-default"}
        ${value !== 0 ? "animate-pop" : ""}
      `}
    >
      {symbol}
    </button>
  );
}
