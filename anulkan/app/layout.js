//Global high-contrast / font scaling wrapper
import './globals.css';

export const metadata = {
  title: 'AnUlKan | Services for All',
  description: 'Accessible and dignified digital service application portal for everyone.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900 dark:bg-black dark:text-yellow-300 transition-colors">
        {children}
      </body>
    </html>
  );
}