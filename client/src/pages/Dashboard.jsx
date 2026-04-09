import React, { useEffect, useState } from 'react';
import { Users, Package, ShoppingCart } from 'lucide-react';
import { customerApi, productApi, orderApi } from '../api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    customers: 0,
    products: 0,
    orders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [c, p, o] = await Promise.all([
          customerApi.getAll(),
          productApi.getAll(),
          orderApi.getAll()
        ]);
        setStats({
          customers: c.data.length,
          products: p.data.length,
          orders: o.data.length
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Customers</p>
            <p className="text-2xl font-bold">{stats.customers}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Products</p>
            <p className="text-2xl font-bold">{stats.products}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 rounded-full text-purple-600">
            <ShoppingCart size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Orders</p>
            <p className="text-2xl font-bold">{stats.orders}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="flex gap-4">
           {/* Add buttons for quick actions like 'Create Order', 'Add Customer' */}
           <p className="text-gray-600">Welcome to the Order Management System. Use the navigation bar to manage your data.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
