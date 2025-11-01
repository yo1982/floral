import React from 'react';
import { USER_PROFILE, ORDER_HISTORY } from '../constants';
import { Order } from '../types';

interface DashboardProps {
  onNavigateToShop: () => void;
}

const getStatusColor = (status: Order['status']) => {
  switch (status) {
    case 'Delivered': return 'bg-green-100 text-green-800';
    case 'Shipped': return 'bg-blue-100 text-blue-800';
    case 'Processing': return 'bg-yellow-100 text-yellow-800';
    case 'Cancelled': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const Dashboard: React.FC<DashboardProps> = ({ onNavigateToShop }) => {
  const user = USER_PROFILE;
  const orders = ORDER_HISTORY;

  return (
    <div className="space-y-12">
      <div className="text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="mt-4 text-lg text-gray-600">Here's your account overview and order history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Settings */}
        <div className="lg:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">Profile Settings</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                        <p className="font-semibold">{user.name}</p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500">Email Address</label>
                        <p className="font-semibold">{user.email}</p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500">Shipping Address</label>
                        <p className="font-semibold">
                            {user.address.street}<br/>
                            {user.address.city}, {user.address.state} {user.address.zip}
                        </p>
                    </div>
                </div>
                <button className="mt-6 w-full px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full hover:bg-gray-300 transition-colors">
                    Edit Profile
                </button>
            </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-2">
           <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">Order History</h2>
            <div className="space-y-6">
                {orders.map(order => (
                    <div key={order.id} className="bg-white p-6 rounded-lg shadow-md">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-4 mb-4">
                           <div>
                             <p className="font-bold text-lg text-gray-900">Order #{order.id}</p>
                             <p className="text-sm text-gray-500">Date: {new Date(order.date).toLocaleDateString()}</p>
                           </div>
                           <div className="mt-2 sm:mt-0 text-left sm:text-right">
                                <span className={`text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full ${getStatusColor(order.status)}`}>{order.status}</span>
                                <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                           </div>
                        </div>
                        <ul className="space-y-2">
                           {order.items.map(item => (
                               <li key={item.id} className="flex items-center space-x-3">
                                   <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-md"/>
                                   <div className="flex-grow">
                                     <p className="font-semibold text-sm">{item.name}</p>
                                     <p className="text-xs text-gray-500">{item.quantity} x ${item.price.toFixed(2)}</p>
                                   </div>
                               </li>
                           ))}
                        </ul>
                    </div>
                ))}
                 {orders.length === 0 && (
                    <div className="bg-white p-8 rounded-lg shadow-md text-center">
                        <p className="text-gray-500">You haven't placed any orders yet.</p>
                        <button 
                            onClick={onNavigateToShop}
                            className="mt-4 px-6 py-2 bg-pink-600 text-white font-semibold rounded-full hover:bg-pink-700"
                        >
                            Start Shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
