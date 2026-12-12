import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Spinner } from '@/components/common/Feedback';
import HomePage from '@/pages/Home/HomePage';

const PropertiesPage = lazy(() => import('@/pages/Properties/PropertiesPage'));
const PropertyDetailPage = lazy(() => import('@/pages/PropertyDetail/PropertyDetailPage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const LegalPage = lazy(() => import('@/pages/Legal/LegalPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

// Admin: dimuat terpisah (lazy) agar tidak membebani pengunjung
const AdminRoot = lazy(() => import('@/pages/Admin/AdminRoot'));
const AdminLogin = lazy(() => import('@/pages/Admin/AdminLogin'));
const AdminShell = lazy(() => import('@/pages/Admin/AdminShell'));
const AdminOverview = lazy(() => import('@/pages/Admin/AdminOverview'));
const AdminProperties = lazy(() => import('@/pages/Admin/AdminProperties'));
const AdminPropertyForm = lazy(() => import('@/pages/Admin/AdminPropertyForm'));
const AdminInquiries = lazy(() => import('@/pages/Admin/AdminInquiries'));
const AdminSettings = lazy(() => import('@/pages/Admin/AdminSettings'));

export default function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="properties" element={<PropertiesPage />} />
          <Route path="properties/:slug" element={<PropertyDetailPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="help" element={<LegalPage kind="help" />} />
          <Route path="privacy" element={<LegalPage kind="privacy" />} />
          <Route path="terms" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="admin" element={<AdminRoot />}>
          <Route path="login" element={<AdminLogin />} />
          <Route element={<AdminShell />}>
            <Route index element={<AdminOverview />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="properties/new" element={<AdminPropertyForm />} />
            <Route path="properties/:id" element={<AdminPropertyForm />} />
            <Route path="inquiries" element={<AdminInquiries />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
