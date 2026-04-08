import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FirebaseInit from '@/components/FirebaseInit';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'TestClone - Practice Platform',
  description: 'Full-stack test preparation platform'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <FirebaseInit />
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
