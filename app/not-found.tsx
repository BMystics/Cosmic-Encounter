"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
      <div className="text-6xl">🛸</div>
      <h1 className="text-3xl font-bold text-purple-300">404</h1>
      <p className="text-slate-300 text-lg text-center">הדף לא נמצא בגלקסיה</p>
      <button
        onClick={() => router.push("/")}
        className="mt-2 bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-colors"
      >
        חזרה לדף הבית
      </button>
    </div>
  );
}
