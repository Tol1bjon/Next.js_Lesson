"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button
      onClick={() => setCount(count + 1)}
      className="rounded-full border border-white/20 bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:bg-zinc-200"
    >
      Нажато: {count}
    </button>
  );
}
