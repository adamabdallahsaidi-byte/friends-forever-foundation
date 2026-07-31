import './globals.css';

export const metadata = {
  title: 'Friends Forever Foundation',
  description: 'Prosperity Is What We Seek — supporting vulnerable communities across Tanzania.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
