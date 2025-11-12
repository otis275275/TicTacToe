import Square from "./Square";

export default function Board({ isNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[i] = isNext ? "O" : "X";

    const curX = Math.floor(i / 3);
    const curY = i % 3;

    onPlay(nextSquares, curX, curY);
  }

  const winner = calculateWinner(squares);
  let winLine = [];
  let status;
  if (winner) {
    const [winnerInfo, ...line] = winner;
    winLine = line.slice();
    status = `Winner: ${winnerInfo}`;
  } else {
    status = `Next turn: ${isNext ? "O" : "X"}`;
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="grid grid-cols-3 gap-2">
        {squares.map((_, index) => {
          const winnerSquare = winLine.includes(index);
          return (
            <Square
              key={index}
              onClick={() => handleClick(index)}
              value={squares[index]}
              winnerSquare={winnerSquare ? "win" : ""}
            />
          );
        })}
      </div>

      {/* Status */}
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-700">{status}</h3>
        {squares.every((v) => v !== null) && !winner && (
          <h3 className="text-red-500 font-medium mt-1">The board is full!</h3>
        )}
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const linesOfWinner = [
    [0, 1, 2], // rows
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], // columns
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], // diagonal
    [2, 4, 6],
  ];

  for (let [a, b, c] of linesOfWinner) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return [squares[a], a, b, c];
    }
  }
  return null;
}
