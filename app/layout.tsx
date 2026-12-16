import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'Task Board' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Task Board</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
