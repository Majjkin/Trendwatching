import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Toast } from './Toast';

export function AppShell() {
  return (
    <div className="min-h-screen bg-tiktok-gray-50">
      <Header />
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <Outlet />
      </main>
      <Toast />
    </div>
  );
}


