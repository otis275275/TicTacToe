import { useState } from "react";
import Board from "./Board";

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [coors, setCoor] = useState([]);
  const [isAscending, setIsAscending] = useState(true);

  const currentSquares = history[currentMove];
  const isNext = currentMove % 2 === 0;

  function handlePlay(nextSquares, curX, curY) {
    const newHistory = [...history.slice(0, currentMove + 1), nextSquares];
    const newCoor = (isNext ? "O: " : "X: ") + `(${curX}, ${curY})`;
    setHistory(newHistory);
    setCurrentMove(newHistory.length - 1);
    setCoor([...coors, newCoor]);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  let moves = history.map((squares, move) => {
    const description = move > 0 ? "Go to move #" + move : "Go to game start";

    return (
      <li key={move} className="mb-1">
        {move === currentMove ? (
          <span className="font-semibold text-gray-700">You are at move #{move}</span>
        ) : (
          <button
            onClick={() => jumpTo(move)}
            className="px-2 py-1 rounded bg-blue-200 hover:bg-blue-300 transition-colors shadow-sm"
          >
            {description}
          </button>
        )}
      </li>
    );
  });

  if (!isAscending) moves = moves.slice().reverse();

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Tic-Tac-Toe Game</h1>

      <div className="flex flex-col lg:flex-row gap-10 w-full max-w-5xl">
        {/* Board */}
        <div className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-xl h-[500px]">
          <Board isNext={isNext} squares={currentSquares} onPlay={handlePlay} />
        </div>

        {/* Right panel: Moves & Coordinates */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          {/* Moves */}
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3 text-gray-700">Game History</h2>
            <ol className="list-decimal ml-5 max-h-64 overflow-y-auto">{moves}</ol>
            <button
              onClick={() => setIsAscending(!isAscending)}
              className="mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium shadow-sm transition-colors"
            >
              Toggle sort
            </button>
          </div>

          {/* Coordinates */}
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3 text-[#6b8cff]">Location of each move</h2>
            <ul className="list-disc ml-5 max-h-64 overflow-y-auto">
              {coors.map((coor, index) => (
                <li key={index} className="text-gray-700">
                  {coor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
