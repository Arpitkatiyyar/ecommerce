import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AdminSidebar from '../components/AdminSidebar';

const AdminLayout = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="page-shell flex-1 py-8">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <AdminSidebar />
        <section className="space-y-6">
          <Outlet />
        </section>
      </div>
    </main>
  </div>
);

export default AdminLayout;
