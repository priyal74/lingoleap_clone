import './globals.css';
import type { ReactNode } from 'react';
export const metadata = { title: 'LingoLeap — Learn a language every day', description: 'Bite-sized language learning with practice, progress and rewards.' };
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
