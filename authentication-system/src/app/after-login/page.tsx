"use client";

import { UserButton, useUser } from "@clerk/nextjs";

export default function AfterLoginPage() {
  const { user } = useUser();

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold text-slate-900">Task Pilot</div>
          <UserButton />
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-73px)] items-center justify-center px-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">
              Welcome
            </p>
            <h1 className="mt-4 text-3xl font-bold text-slate-900">
              Welcome{" "}
              {user?.firstName ??
                user?.emailAddresses?.[0]?.emailAddress ??
                "user"}
            </h1>
            <p className="mt-4 text-base text-slate-600">
              You have successfully signed in.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
