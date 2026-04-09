import { useState, useEffect } from 'react';
import { Layout, Users, Package, ShoppingCart, LayoutDashboard } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Products from './pages/Products';
import Orders from './pages/Orders';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'customers': return <Customers />;
      case 'products': return <Products />;
      case 'orders': return <Orders />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-slate-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="flex items-center gap-2 text-xl font-bold">
                <Layout className="w-6 h-6" /> OMS
              </span>
              <div className="ml-10 flex items-baseline space-x-4">
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${currentPage === 'dashboard' ? 'bg-slate-900 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
                >
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </button>
                <button
                  onClick={() => setCurrentPage('customers')}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${currentPage === 'customers' ? 'bg-slate-900 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
                >
                  <Users className="w-4 h-4" /> Customers
                </button>
                <button
                  onClick={() => setCurrentPage('products')}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${currentPage === 'products' ? 'bg-slate-900 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
                >
                  <Package className="w-4 h-4" /> Products
                </button>
                <button
                  onClick={() => setCurrentPage('orders')}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${currentPage === 'orders' ? 'bg-slate-900 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
                >
                  <ShoppingCart className="w-4 h-4" /> Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow p-6">
        <div className="max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
