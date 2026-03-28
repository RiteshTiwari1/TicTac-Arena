import type { ClientPlayer } from "../types/game";

interface PlayerInfoProps {
  player: ClientPlayer;
  isCurrentTurn: boolean;
  isYou: boolean;
}

export default function PlayerInfo({ player, isCurrentTurn, isYou }: PlayerInfoProps) {
  const markSymbol = player.mark === 1 ? "X" : "O";
  const markColor = player.mark === 1 ? "text-cyan-400" : "text-rose-400";
  const borderColor = player.mark === 1 ? "border-cyan-400" : "border-rose-400";

  return (
    <div
      className={`
        flex flex-col items-center gap-1 px-4 py-3 rounded-xl
        transition-all duration-300
        ${isCurrentTurn ? `bg-slate-700/60 border-2 ${borderColor} shadow-lg` : "bg-slate-800/40 border-2 border-transparent"}
      `}
    >
      <span className={`text-2xl font-bold ${markColor}`}>{markSymbol}</span>
      <span className="text-sm text-slate-300 truncate max-w-[100px]">
        {player.displayName}
      </span>
      {isYou && (
        <span className="text-[10px] text-slate-500 uppercase tracking-wider">(you)</span>
      )}
    </div>
  );
}
