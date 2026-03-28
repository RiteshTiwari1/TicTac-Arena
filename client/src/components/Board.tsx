import Cell from "./Cell";

interface BoardProps {
  board: number[];
  onCellClick: (index: number) => void;
  disabled: boolean;
  winningCombo: number[] | null;
}

export default function Board({ board, onCellClick, disabled, winningCombo }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2 w-full max-w-[320px] mx-auto">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          index={index}
          onClick={onCellClick}
          disabled={disabled}
          isWinning={winningCombo?.includes(index) || false}
        />
      ))}
    </div>
  );
}
