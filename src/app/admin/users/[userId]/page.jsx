'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';

export default function UserDetails() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const params = useParams(); // ✅ Get dynamic params
  const { userId } = params;


  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`/api/admin/users/${userId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 p-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p>Loading user details...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-neutral-50 p-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p>User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center text-primary-900 mb-6 hover:text-primary-700"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-primary-900 mb-6">User Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <DetailItem label="Name" value={user.name} />
                <DetailItem label="Phone" value={user.phone} />
                <DetailItem label="Age" value={user.age} />
                <DetailItem label="Gender" value={user.gender} />
                <DetailItem label="LGA" value={user.lga} />
                <DetailItem label="Ward" value={user.ward} />
                <DetailItem label="Community" value={user.community} />
              </div>
              
              <div className="space-y-4">
                <DetailItem label="Unique Code" value={user.uniqueCode} />
                <DetailItem label="BVN" value={user.bvn} />
                <DetailItem label="NIN" value={user.nin} />
                <DetailItem label="Bank Name" value={user.bankName} />
                <DetailItem label="Account Number" value={user.bankAccountNumber} />
                <DetailItem label="Occupation" value={user.occupation} />
                <DetailItem label="Education" value={user.educationalQualification} />
                <DetailItem label="Government Benefit" value={user.governmentBenefit} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="border-b border-neutral-100 pb-2">
      <dt className="text-sm font-medium text-neutral-500">{label}</dt>
      <dd className="mt-1 text-sm text-neutral-900">{value || 'N/A'}</dd>
    </div>
  );
}