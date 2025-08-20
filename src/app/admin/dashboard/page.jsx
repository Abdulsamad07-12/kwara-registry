'use client';

import { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";
import { 
  EyeIcon, 
  MagnifyingGlassIcon, 
  PencilIcon, 
  TrashIcon,
  ChartBarIcon,
  UserGroupIcon,
  MapIcon,
  CakeIcon,
  AcademicCapIcon,
  BanknotesIcon
} from '@heroicons/react/24/solid';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) {
          router.push('/admin/login');
          return;
        }

        const response = await fetch(`/api/admin/users?page=${currentPage}&searchTerm=${searchTerm}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error('Failed to fetch users');
        
        const data = await response.json();
        setUsers(data);
        setTotalPages(Math.ceil(data.length / 20));
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [currentPage, searchTerm, router]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleDelete = async (userId) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to delete user');
      setUsers(users.filter(user => user._id !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push("/admin/login"); 
  };

  // Calculate statistics
  const totalUsers = users.length;
  const lgasCovered = new Set(users.map(u => u.lga)).size;
  const avgAge = Math.round(users.reduce((sum, user) => sum + (user.age || 0), 0) / totalUsers) || 0;
  const maleCount = users.filter(u => u.gender === 'male').length;
  const femaleCount = users.filter(u => u.gender === 'female').length;

  return (
    <div className="min-h-screen bg-primary-50">
      {/* Header */}
      <header className="bg-primary-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-complementary-500 text-primary-900 px-4 py-2 rounded-lg hover:bg-complementary-600 transition-colors"
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <div className="p-4 md:p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard 
            icon={<UserGroupIcon className="h-6 w-6 text-primary-600" />}
            title="Total Users"
            value={totalUsers}
          />
          <StatCard 
            icon={<MapIcon className="h-6 w-6 text-primary-600" />}
            title="LGAs Covered"
            value={lgasCovered}
          />
          <StatCard 
            icon={<CakeIcon className="h-6 w-6 text-primary-600" />}
            title="Avg. Age"
            value={avgAge}
          />
          <StatCard 
            icon={<UserGroupIcon className="h-6 w-6 text-primary-600" />}
            title="Gender Ratio"
            value={`${maleCount}M : ${femaleCount}F`}
          />
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 border border-primary-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 bg-primary-50"
            />
            <MagnifyingGlassIcon className="h-5 w-5 text-primary-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* User Table (Desktop) */}
        <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-primary-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">LGA</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Ward</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-primary-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-neutral-600">
                    Loading...
                  </td>
                </tr>
              ) : users?.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-neutral-600">
                    No users found.
                  </td>
                </tr>
              ) : (
                users?.map((user) => (
                  <tr 
                    key={user._id} 
                    className="border-b border-primary-100 hover:bg-primary-50 cursor-pointer"
                    onClick={() => router.push(`/admin/users/${user._id}`)}
                  >
                    <td className="px-6 py-4 text-sm text-neutral-700">{user.name}</td>
                    <td className="px-6 py-4 text-sm text-neutral-700">{user.phone}</td>
                    <td className="px-6 py-4 text-sm text-neutral-700">{user.lga}</td>
                    <td className="px-6 py-4 text-sm text-neutral-700">{user.ward}</td>
                    <td className="px-6 py-4 text-sm text-neutral-700">
                      <div className="flex space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/admin/users/${user._id}`);
                          }}
                          className="text-primary-500 hover:text-primary-600"
                        >
                          <EyeIcon className="h-5 w-5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(user._id);
                          }}
                          className="text-secondary-500 hover:text-secondary-600"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* User Cards (Mobile) */}
        <div className="md:hidden space-y-4">
          {loading ? (
            <div className="bg-white p-4 rounded-lg shadow text-center text-neutral-600">
              Loading...
            </div>
          ) : users?.length === 0 ? (
            <div className="bg-white p-4 rounded-lg shadow text-center text-neutral-600">
              No users found
            </div>
          ) : (
            users?.map((user) => (
              <div 
                key={user._id} 
                className="bg-white rounded-lg shadow overflow-hidden hover:bg-primary-50 cursor-pointer"
                onClick={() => router.push(`/admin/users/${user._id}`)}
              >
                <div className="p-4 border-b border-primary-100">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-neutral-900">{user.name}</h3>
                    <span className="text-sm text-neutral-500">{user.phone}</span>
                  </div>
                  <div className="flex mt-2 text-sm text-neutral-500">
                    <span className="mr-3">{user.lga}</span>
                    <span>{user.ward}</span>
                  </div>
                </div>
                <div className="flex justify-end p-2 space-x-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/admin/users/${user._id}`);
                    }}
                    className="text-primary-500 hover:text-primary-600 p-1"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(user._id);
                    }}
                    className="text-secondary-500 hover:text-secondary-600 p-1"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-primary-900 text-white rounded-lg disabled:bg-neutral-300 mr-2"
          >
            Previous
          </button>
          <span className="flex items-center px-4 text-neutral-700">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-primary-900 text-white rounded-lg disabled:bg-neutral-300 ml-2"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center">
        <div className="p-2 rounded-full bg-primary-50 mr-3">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-500">{title}</p>
          <p className="text-xl font-semibold text-neutral-900">{value}</p>
        </div>
      </div>
    </div>
  );
}