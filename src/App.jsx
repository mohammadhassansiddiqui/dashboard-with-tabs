import React, { useState } from 'react';

// --- SUB-COMPONENTS (The "Views") ---

const ProfileView = () => (
  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
    <h3 className="text-xl font-bold mb-4">User Profile</h3>
    <div className="flex items-center gap-4 mb-6">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-3xl">👤</div>
      <div>
        <p className="text-lg font-bold">Mohammad Hassan</p>
        <p className="text-gray-500">Karachi, Pakistan</p>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-400 uppercase font-bold">Email</p>
        <p className="font-medium">siddiqui4630732@cloud.neduet.edu.pk</p>
      </div>
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-400 uppercase font-bold">Member Since</p>
        <p className="font-medium">March 2026</p>
      </div>
    </div>
  </div>
);

const OrdersView = () => (
  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
    <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
    <div className="space-y-3">
      {[
        { id: '#8821', item: 'Peshawari Chappal', status: 'Delivered', price: '$45' },
        { id: '#8822', item: 'Cotton Kurta', status: 'Processing', price: '$30' },
      ].map(order => (
        <div key={order.id} className="flex justify-between items-center p-4 border rounded-xl">
          <div>
            <p className="font-bold">{order.item}</p>
            <p className="text-xs text-gray-400">{order.id}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-emerald-600">{order.price}</p>
            <p className="text-xs px-2 py-1 bg-gray-100 rounded-full">{order.status}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SettingsView = () => (
  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
    <h3 className="text-xl font-bold mb-4">Account Settings</h3>
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <span>Email Notifications</span>
        <div className="w-10 h-5 bg-emerald-500 rounded-full relative"><div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5"></div></div>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <span>Dark Mode</span>
        <div className="w-10 h-5 bg-gray-300 rounded-full relative"><div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5"></div></div>
      </div>
      <button className="w-full py-2 bg-red-50 text-red-600 font-bold rounded-lg border border-red-100 hover:bg-red-100 transition">
        Logout
      </button>
    </div>
  </div>
);

// --- MAIN DASHBOARD ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Profile');

  const tabs = ['Profile', 'Orders', 'Settings'];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Sidebar Navigation */}
        <div className="bg-slate-900 md:w-64 p-6 text-white">
          <h2 className="text-xl font-black mb-8 text-emerald-400 tracking-tighter">DASHBOARD</h2>
          <nav className="flex md:flex-col gap-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 md:flex-none text-left px-4 py-3 rounded-xl font-bold transition-all ${
                  activeTab === tab 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 min-h-[400px]">
          {activeTab === 'Profile' && <ProfileView />}
          {activeTab === 'Orders' && <OrdersView />}
          {activeTab === 'Settings' && <SettingsView />}
        </div>

      </div>
    </div>
  );
}