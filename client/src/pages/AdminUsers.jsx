import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ResponsiveTable from '../components/ResponsiveTable';
import { formatDate } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const { data } = await api.get('/users');
        setUsers(data.users || []);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) return <LoadingSpinner label="Loading users" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading">User Management</h1>
        <p className="muted-text mt-1">Monitor registered customers and admin accounts.</p>
      </div>

      {users.length === 0 ? (
        <EmptyState title="No users found" description="Seed data creates sample users for the dashboard." />
      ) : (
        <ResponsiveTable columns={[ 'Name', 'Email', 'Role', 'Joined' ]}>
          {users.map((user) => (
            <tr key={user._id} className="hover:bg-white/5">
              <td className="px-6 py-4 font-medium text-white">{user.name}</td>
              <td className="px-6 py-4">{user.email}</td>
              <td className="px-6 py-4">
                <span className={`badge ${user.role === 'admin' ? 'bg-brand-500/15 text-brand-200' : 'bg-white/10 text-slate-200'}`}>
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4">{formatDate(user.createdAt)}</td>
            </tr>
          ))}
        </ResponsiveTable>
      )}
    </div>
  );
};

export default AdminUsers;
