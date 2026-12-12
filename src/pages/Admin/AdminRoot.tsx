import { Outlet } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { useSeo } from '@/hooks/useSeo';

/** Pembungkus semua route /admin: menyediakan sesi & menandai halaman noindex. */
export default function AdminRoot() {
  useSeo({ title: 'Admin', noindex: true });
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
