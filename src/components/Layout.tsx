import React from 'react';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="atmosphere" aria-hidden="true" />
      <main className="flex-1 container mx-auto px-4 pt-10 pb-28 max-w-md relative z-10">
        {children}
      </main>
    </div>
  );
}
