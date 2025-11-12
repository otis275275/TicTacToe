export default function Square({ onClick, value, winnerSquare }) {
  return (
    <button
      onClick={onClick}
      className={
        "w-20 h-20 md:w-24 md:h-24 flex justify-center items-center text-3xl md:text-4xl font-bold border rounded-xl transition-all duration-200 " +
        (winnerSquare === "win"
          ? "bg-[#cb0606] text-white shadow-2xl scale-110 win"
          : "bg-white hover:bg-blue-100 active:bg-blue-200")
      }
    >
      {value}
    </button>
  );
}
