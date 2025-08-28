"use client";

import { signOut, useSession } from "next-auth/react";

export function NavBar() {
  const { data } = useSession();
  const user = data?.user;
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="/" className="text-lg font-semibold">Calculus Premium</a>
        <nav className="flex items-center gap-4 text-sm">
          <a href="/learn/differentiation" className="hover:underline">Differentiation</a>
          <a href="/learn/integration" className="hover:underline">Integration</a>
          <a href="/quiz" className="hover:underline">Quiz</a>
          <a href="/progress" className="hover:underline">Progress</a>
          <a href="/learn/premium" className="hover:underline">Premium</a>
          {user ? (
            <>
              <span className="text-gray-600">{user.email}</span>
              <button onClick={() => signOut()} className="rounded border px-3 py-1 hover:bg-gray-50">Log out</button>
            </>
          ) : (
            <>
              <a href="/login" className="hover:underline">Log in</a>
              <a href="/register" className="rounded bg-indigo-600 px-3 py-1 text-white hover:bg-indigo-700">Sign up</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

